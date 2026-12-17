// 휴대폰 전용 UI. 출력에 쓰이는 카드 내부에는 요소를 넣지 않는다.
((tool) => {
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();

  function init() {
    const $ = selector => document.querySelector(selector);
    const body = document.body;
    const names = {
      builder: '프로필 빌더', profile: '프로필 카드', sns: 'SNS 화면',
      crop: '일괄 크롭', tarot: '타로 카드', gif: 'GIF 만들기',
      guide: 'SNS 사용 가이드', tips: '프롬프트 문법'
    };
    const details = ['자유 배치', '템플릿', '플랫폼 합성', '자르기 · 압축', '앞면 · 뒷면', 'GIF · WebP'];
    const icons = {
      builder:'M3 3h8v9H3zM15 3h6v5h-6zM3 16h8v5H3zM15 12h6v9h-6z',
      profile:'M2 5h20v14H2zM14 10h5m-5 4h3M5 16q3-5 6 0M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
      sns:'M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM7 10h.1m4.9 0h.1m4.9 0h.1',
      crop:'M6 2v16h16M2 6h16v16M11 13l11-11',
      tarot:'M5 2h14v20H5zM12 6q0 5-4 6 4 1 4 6 0-5 4-6-4-1-4-6Z',
      gif:'M2 4h20v16H2zM10 9l5 3-5 3zM6 4v16M18 4v16M2 9h4M2 15h4M18 9h4M18 15h4',
      guide:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
      tips:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
      back:'M14 5l-7 7 7 7', next:'M9 5l7 7-7 7',
      add:'M12 4v16M4 12h16', close:'M5 5l14 14M5 19L19 5',
      image:'M3 4h18v16H3zM3 17l5-5 4 4 4-5 5 6M10 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
      fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 8h8v8H8z',
      large:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
      edit:'M4 20l4-1L21 6l-3-3L5 16zM15 6l3 3',
      split:'M3 4h18v16H3zM3 12h18',
      settings:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7zM13 10h4v4h-4zM7 16h4v4H7z',
      save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
      zip:'M2 6h8l2 2h10v12H2zM15 9v2m2 1v2m-2 1v2',
      preset:'M6 3h12v18l-6-4-6 4z',
      reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',
      undo:'M9 4l-6 6 6 6M3 10h11q7 0 7 9', redo:'M15 4l6 6-6 6M21 10H10q-7 0-7 9',
      play:'M6 4l13 8-13 8z'
    };
    const icon = key => '<svg class="gs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
    const logo = '<span class="gs-logo" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
    const make = (tag, cls, html) => {
      const el = document.createElement(tag);
      el.className = cls;
      el.innerHTML = html;
      return el;
    };
    const button = (key, label, handler) => {
      const el = make('button','gs-action',icon(key));
      el.type = 'button';
      el.setAttribute('aria-label',label);
      el.title = label;
      el.onclick = handler;
      return el;
    };
    body.dataset.gen = tool;
    if (tool === 'home') {
      $('.header').innerHTML = '<div class="gs-word">'+logo+'GEN SERIES</div><h1>이미지 도구</h1>';
      document.querySelectorAll('.card').forEach((card,i) => {
        const key = Object.keys(names)[i];
        card.dataset.kind = key;
        card.innerHTML = '<div class="gs-mark">'+icon(key)+'</div><strong>'+names[key]+'</strong>' +
          (details[i] ? '<small>'+details[i]+'</small>' : icon('next'));
      });
      return;
    }

    const builder = tool === 'builder', sns = tool === 'sns';
    const editor = ['builder','profile','tarot','sns'].includes(tool);
    const head = make('div','gs-head','<a class="gs-action" href="index.html" aria-label="도구 목록">'+icon('back')+'</a>'+
      '<div class="gs-title"><span>'+logo+'GEN SERIES</span><strong>'+names[tool]+'</strong></div>');
    body.prepend(head);
    if (tool === 'guide') {
      for (const el of document.querySelectorAll('dt,h3')) {
        if(el.textContent==='나눠보기 / 컨트롤만') {
          el.textContent='크게 / 편집 / 분할';
          el.nextElementSibling.textContent='미리보기, 편집, 분할 화면 순으로 전환';
        }
        if(el.textContent==='상단') el.textContent='상단 설정';
        if(el.textContent==='하단 바') el.textContent='작업 메뉴';
      }
      const labels = {추출:'PNG 저장', 저장:'설정 저장', 전환:'크게'};
      document.querySelectorAll('dt,code').forEach(el=>{
        if (Object.hasOwn(labels,el.textContent)) el.textContent=labels[el.textContent];
      });
    }
    if (tool === 'guide' || tool === 'tips') return;
    const dock = $('.mob-bar,.mob-bottom-bar,.tabbar');
    dock.classList.add('gs-dock');
    dock.setAttribute('aria-label','작업 메뉴');
    const paint = (el,key,label) => {
      const svg = el.querySelector('.gs-icon');
      if (svg) svg.querySelector('path').setAttribute('d',icons[key]);
      else el.insertAdjacentHTML('afterbegin',icon(key));
      const caption = el.lastElementChild;
      if (label) caption.textContent = label;
      if (label==='전체 ZIP') el.classList.add('gs-secondary');
    };
    if (tool === 'gif') {
      for (const [i,b] of [...dock.children].entries()) {
        b.innerHTML = '<span>'+['사진','꾸미기','만들기'][i]+'</span>';
        paint(b,['image','settings','play'][i]);
      }
      return;
    }
    if (tool === 'crop') {
      const modes = $('#mode-toggle');
      head.append(modes);
      modes.children[0].textContent = '크롭';
      modes.children[1].textContent = '압축';
      for (const empty of document.querySelectorAll('#stage-empty,#compress-empty')) {
        const pick = make('button','gs-pick',icon('image')+'사진 추가');
        pick.type='button';
        pick.onclick=()=>$('#file-input').click();
        empty.replaceChildren(pick,make('div','hint','여러 장을 한 번에 선택할 수 있어요'));
      }
      $('#drop-zone .label').textContent='탭해서 사진 추가';
      if (!window.showDirectoryPicker) {
        $('#dir-status').hidden = true;
        $('#btn-pick-dir').hidden = true;
        $('#btn-spread').hidden = true;
        $('#btn-save-results-dir').hidden = true;
      }
      const keys = ['image','large','reset','zip','play','zip'];
      const labels = ['사진','크게','초기화','ZIP 저장','압축','ZIP 저장'];
      [...dock.children].forEach((b,i) => paint(b,keys[i],labels[i]));
      $('#mob-fullscreen').addEventListener('click', () => {
        const stage = body.classList.contains('fs-stage');
        const aside = body.classList.contains('fs-aside');
        paint($('#mob-fullscreen'),stage?'settings':aside?'split':'large',stage?'설정':aside?'분할':'크게');
      });
      const update = () => {
        $('#mob-save-zip').disabled = $('#btn-save-results-zip').disabled;
        $('#mob-save-crop').disabled = $('#btn-clear-all').disabled;
        $('#mob-run-compress').disabled = $('#btn-clear-all').disabled;
      };
      const observer = new MutationObserver(update);
      for (const b of [$('#btn-save-results-zip'),$('#btn-clear-all')]) observer.observe(b,{attributes:true,attributeFilter:['disabled']});
      update();
      return;
    }
    if (!editor) return;
    const settingsName=tool==='tarot'?'화면 설정':'화면 및 저장 설정';
    const settings = make('dialog','gs-sheet','<div class="gs-sheet-title">'+settingsName+'</div>');
    settings.setAttribute('aria-label',settingsName);
    body.append(settings);
    const toolbar = $('.top-toolbar');
    const close = () => settings.close();
    settings.firstElementChild.append(button('close','닫기',close));
    settings.addEventListener('click', e => {
      if (e.target === settings && e.clientY < settings.getBoundingClientRect().top) close();
    });
    settings.append(toolbar);
    const quality = $('#qualityPopup');
    if (quality) settings.append(quality);
    if (builder) {
      for (const [id,key,label] of [['undoBtn','undo','되돌리기'],['redoBtn','redo','다시 실행']]) {
        const b = $('#'+id);
        b.className='gs-action';
        b.innerHTML=icon(key);
        b.setAttribute('aria-label',label);
        head.append(b);
      }
    }
    head.append(button('fit','화면에 맞춤',()=>fit(true)),button('settings',settingsName,()=>settings.showModal()));
    if (sns) {
      if (!window.showDirectoryPicker) $('#btnBatchFolder').hidden=true;
      $('#zoomPresetFit').textContent='맞춤';
      applyGlobalImages();
    }
    const wrap = $('.canvas-wrap,.preview-wrapper');
    const target = builder?$('#canvas'):$('#captureArea');
    const slider = $(builder?'#zoomRange':sns?'#uiZoomSlider':'#inpZoom');
    if (!sns) slider.min = '1';
    const num = $(builder?'#zoomNum':sns?'#numUiZoom':'#numZoom');
    if (!sns) num.min = '1';
    let manual = false, pending = 0;
    // 크기가 바뀐 경우에만 재측정. 사용자가 직접 정한 확대율은 편집 중에 유지한다.
    function fit(force=false) {
      if (force) manual=false;
      if (pending || manual) return;
      pending=requestAnimationFrame(()=>{
        pending=0;
        const w=wrap.clientWidth-26, h=wrap.clientHeight-26;
        if (manual || w<1 || h<1) return;
        const card = tool==='profile'?target.querySelector('.profile-card'):tool==='tarot'?target.querySelector('.tarot-card-container'):target;
        if (!card || !card.offsetWidth) return;
        const width = sns?Math.max(card.offsetWidth,card.scrollWidth):card.offsetWidth;
        const height = sns?Math.max(card.offsetHeight,card.scrollHeight):card.offsetHeight;
        const pct = Math.max(1,Math.floor(Math.min(w/width,h/height,1)*100));
        if (sns) setUiZoom(Math.max(.05,pct/100));
        else if (builder) { slider.value=pct; onZoom(); }
        else setZoom(pct);
        wrap.scrollTo(0,0);
      });
    }
    window.genMobileFit=fit;
    const resize = new ResizeObserver(()=>fit());
    resize.observe(wrap);
    resize.observe(target);
    for (const el of [slider,num]) el.addEventListener('input',()=>manual=true);
    toolbar.addEventListener('click',e=>{
      const theme=e.target.closest('button')?.textContent.trim();
      if (sns && (theme==='−' || theme==='+')) manual=true;
      if (theme==='라이트' || theme==='다크') body.toggleAttribute('data-light',theme==='라이트');
      const preset=e.target.closest('.zoom-preset');
      if (!preset) return;
      if (/맞춤|FIT/.test(preset.textContent)) fit(true);
      else if (/\d/.test(preset.textContent)) manual=true;
    });
    fit(true);
    if (builder) {
      const buttons=[...dock.children];
      const panes=['left','canvas','right'];
      function panel(name) {
        body.dataset.pane=name;
        panes.forEach((p,i)=>buttons[i*2].setAttribute('aria-pressed',String(p===name)));
        fit(true);
      }
      panes.forEach((p,i)=>{
        const b=buttons[i*2];
        paint(b,['builder','large','settings'][i]);
        b.onclick=()=>panel(body.dataset.pane===p && p!=='canvas'?'canvas':p);
      });
      paint(buttons[5],'save','PNG 저장');
      paint(buttons[6],'zip','전체 ZIP');
      $('.left-panel').addEventListener('click', e=>{
        if (e.target.closest('.widget-btn')) {
          panel('right');
          $('.right-panel').scrollTop=0;
        }
      });
      panel('left');
    } else {
      const buttons=[...dock.children];
      const toggle=sns?buttons[1]:buttons[2];
      const keys=sns?['image','large','preset','save']:['add','image','large','save','zip'];
      const labels=sns?['사진','크게','설정 저장','PNG 저장']:[tool==='tarot'?'새 카드':'새 슬롯','사진','크게','PNG 저장','전체 ZIP'];
      buttons.forEach((b,i)=>paint(b,keys[i],labels[i]));
      const refresh=()=>{
        const preview=body.matches('.fs-preview,.fullscreen-preview');
        const controls=body.matches('.fs-controls,.fullscreen-controls');
        paint(toggle,preview?'edit':controls?'split':'large',preview?'편집':controls?'분할':'크게');
        fit(true);
      };
      toggle.addEventListener('click',refresh);
      body.addEventListener('change', e=>{ if(e.target.matches('input[name="mode"]')) fit(true); });
    }
    const stage=$('#cropStage');
    if (stage) {
      const img=$('#cropImg');
      const layout=()=>{
        if (!stage.clientWidth || !img.naturalWidth) return;
        const scale=Math.min((stage.clientWidth-24)/img.naturalWidth,(stage.clientHeight-24)/img.naturalHeight);
        if (scale<=0) return;
        img.style.width=Math.round(img.naturalWidth*scale)+'px';
        img.style.height=Math.round(img.naturalHeight*scale)+'px';
        renderCropBox();
      };
      new ResizeObserver(layout).observe(stage);
      img.addEventListener('load',layout);
    }
  }
})(document.currentScript.dataset.tool);
