

(function(){
  const SLOGAN = '限界を超えろ、勝利はここから';
  
  function stripArtifacts(root){
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const junk = /\\[123]/g;
    let n; const todo=[];
    while((n=walker.nextNode())){
      if(junk.test(n.nodeValue)) todo.push(n);
    }
    todo.forEach(t=>{ t.nodeValue = t.nodeValue.replace(junk, '').replace(/[\/]{2,}/g,'/').trim() });
  }
  
  function fixSlogan(){
    
    const candidates = Array.from(document.querySelectorAll('header, .topbar')).flatMap(el=>Array.from(el.querySelectorAll('*')));
    candidates.forEach(el=>{
      if(el.childNodes.length===1 && el.childNodes[0].nodeType===3){
        const txt = el.textContent.trim();
        if(/<\s*span\s+data-i18n-ultra\s*>/i.test(txt)){
          el.textContent = txt.replace(/<[^>]+>/g,''); // keep plain text only
        }
      }
    });
    
    const pill = document.querySelector('.chip, .slogan, .header-slogan');
    if(pill){
      pill.innerHTML = SLOGAN;
    }
  }
  
  function fixTitles(){
    document.querySelectorAll('.panel-title').forEach(el=>{
      el.textContent = el.textContent.replace(/\\[0-9]/g,'').replace(/\s{2,}/g,' ').trim();
    });
  }

  
  
  function clampBirthdayRange(){
    const el = document.querySelector('#p_birth');
    if(!el) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth()+1).padStart(2,'0');
    const dd = String(today.getDate()).padStart(2,'0');
    
    el.min = '1900-01-01';
    el.max = `${yyyy}-${mm}-${dd}`;
    const isValidDate = (y,m,d) => {
      const dt = new Date(`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`);
      return dt && dt.getFullYear()==+y && (dt.getMonth()+1)==+m && dt.getDate()==+d;
    };
    const validate = () => {
      const v = el.value;
      if(!v){ el.setCustomValidity(''); el.classList.remove('is-error'); return; }
      const m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(!m){ el.setCustomValidity(''); return; }
      const y = +m[1], mo = +m[2], da = +m[3];
      const minY = 1900, maxY = yyyy;
      let err = '';
      if(y < minY || y > maxY) err = `年は${minY}〜${maxY}の範囲で入力してください`;
      else if(mo < 1 || mo > 12) err = '月は01〜12で入力してください';
      else if(!isValidDate(y, mo, da)) err = '日付が正しくありません';
      el.setCustomValidity(err);
      el.classList.toggle('is-error', !!err);
    };
    el.addEventListener('input', validate);
    el.addEventListener('change', validate);
    validate();
  }

  function enhanceDateManual(){
  const el = document.querySelector('#p_birth.input[type="date"], input[type="date"]#p_birth') || document.querySelector('#p_birth');
  if(!el) return;
  try { el.setAttribute('inputmode','numeric'); } catch(e){}
  const daysInMonth = (y,m)=> new Date(y, m, 0).getDate(); // m: 1-12 -> 28..31

  el.addEventListener('input', () => {
    let v = el.value || '';
    if(typeof v === 'string'){
      v = v.replace(/[\.]/g, '/').replace(/年|月/g,'/').replace(/日/g,'').replace(/-/g,'/');
      if(/^\d{8}$/.test(v)) v = v.replace(/(\d{4})(\d{2})(\d{2})/,'$1/$2/$3');
      const m = v.match(/^(\d{4})[\/](\d{1,2})[\/](\d{1,2})$/);
      if(m){
        const Y = +m[1];
        const M = Math.max(1, Math.min(12, +m[2]));
        const Dmax = daysInMonth(Y, M);
        const D = Math.max(1, Math.min(Dmax, +m[3])); // <-- clamp day (fix 02/31 etc.)
        const iso = `${String(Y)}-${String(M).padStart(2,'0')}-${String(D).padStart(2,'0')}`;
        if(el.value !== iso) el.value = iso;
      }
    }
  });

  el.addEventListener('keydown', (e)=>{
    if(e.key.length === 1 && /\d/.test(e.key)){
      
    }
  });

  if(!el.getAttribute('placeholder')) el.setAttribute('placeholder','YYYY-MM-DD');
}
  
    
    el.addEventListener('input', () => {
      let v = el.value || el.valueAsDate || '';
      if(typeof v === 'string'){
        
        v = v.replace(/[\.]/g, '/').replace(/年|月/g,'/').replace(/日/g,'').replace(/-/g,'/');
        
        if(/^\d{8}$/.test(v)) v = v.replace(/(\d{4})(\d{2})(\d{2})/,'$1/$2/$3');
        
        const m = v.match(/^(\d{4})[\/](\d{1,2})[\/](\d{1,2})$/);
        if(m){
          const yyyy = m[1];
          const mm = ('0'+m[2]).slice(-2);
          const dd = ('0'+m[3]).slice(-2);
          const iso = `${yyyy}-${mm}-${dd}`;
          
          if(el.value !== iso) el.value = iso;
        }
      }
    });
    
    el.addEventListener('keydown', (e)=>{
      if(e.key.length === 1 && /\d/.test(e.key)){
        
        
        const raw = el.value.replace(/-/g,'');
        if(raw.length===4 || raw.length===6){
          
          
        }
      }
    });
    
    if(!el.getAttribute('placeholder')) el.setAttribute('placeholder','YYYY-MM-DD');
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    stripArtifacts(document.body);
    fixSlogan();
    fixTitles();
    enhanceDateManual();
    clampBirthdayRange();
  });
})();
