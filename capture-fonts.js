// 화면에서 불러온 글꼴 조각만 이미지에 넣는다. 같은 파일은 한 번만 변환한다.
const captureFonts = (() => {
    const files = new Map();
    let rules;

    function faceKey(face) {
        return [face.fontFamily || face.family, face.fontWeight || face.weight,
            face.unicodeRange || 'U+0-10FFFF'].join('|').replace(/['"\s]/g, '').toLowerCase();
    }

    function indexFonts() {
        const index = new Map();
        for (const sheet of document.styleSheets) {
            let list;
            try { list = sheet.cssRules; } catch { continue; }
            for (const rule of list) {
                if (rule.type !== CSSRule.FONT_FACE_RULE) continue;
                const src = rule.style.getPropertyValue('src');
                if (src.includes('url(')) index.set(faceKey(rule.style), rule);
            }
        }
        return index;
    }

    function inlineFont(url, options) {
        if (!files.has(url)) {
            const request = fetch(url, options).then(response => {
                if (!response.ok) throw new Error('Font ' + response.status);
                return response.blob();
            }).then(blob => new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);
                reader.readAsDataURL(blob);
            })).catch(error => {
                files.delete(url);
                console.warn('글꼴 임베드 실패', error);
                return null;
            });
            files.set(url, request);
        }
        return files.get(url);
    }

    // 공통 글꼴 한 조각으로 연결을 확인한다. 차단된 환경에서 모든 언어 조각을
    // 차례로 요청하는 것을 막고, 온라인이면 이 파일도 저장할 때 재사용한다.
    const webFonts = document.getElementById('webFonts');
    const ready = webFonts && navigator.onLine ? (async () => {
        const url = 'https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxDcwg.woff2';
        if (!await inlineFont(url, { signal: AbortSignal.timeout(2500) })) return;
        if (!webFonts.sheet) {
            await new Promise(resolve => {
                webFonts.addEventListener('load', resolve, { once: true });
                webFonts.addEventListener('error', resolve, { once: true });
            });
        }
        webFonts.media = 'all';
    })() : null;

    return async function captureFonts(root) {
        await ready;
        // 복제한 카드도 레이아웃을 계산한 뒤 새로 필요한 폰트 로딩을 기다린다.
        root.getBoundingClientRect();
        await document.fonts.ready;
        rules ??= indexFonts();
        const active = new Set();
        for (const face of document.fonts) {
            if (face.status !== 'loaded') continue;
            const rule = rules.get(faceKey(face));
            if (!rule) continue;
            if (face.family.includes('Material Icons') &&
                !root.querySelector('.material-icons, .material-icons-outlined')) continue;
            active.add(rule);
        }
        const css = await Promise.all(Array.from(active, async rule => {
            const text = rule.cssText;
            const url = text.match(/url\(["']?(https:\/\/fonts\.gstatic\.com\/[^"')]+)/)?.[1];
            if (!url) return text;
            const data = await inlineFont(url);
            return data ? text.replace(url, data) : '';
        }));
        // 빈 문자열이면 html-to-image가 모든 외부 폰트를 재탐색한다.
        return css.join('\n') || '/* system fonts */';
    };
})();
