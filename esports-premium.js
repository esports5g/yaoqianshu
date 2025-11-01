
(function(){
  try{
    
    document.querySelectorAll('input[type="password"]').forEach(function(pw){
      var wrap = pw.closest('.input-with-toggle') || (function(){
        var div = document.createElement('div'); div.className = 'input-with-toggle';
        pw.parentNode.insertBefore(div, pw); div.appendChild(pw); return div;
      })();
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'toggle-visibility'; btn.setAttribute('aria-label','toggle password');
      btn.innerHTML = '👁';
      btn.addEventListener('click', function(){
        pw.type = pw.type === 'password' ? 'text' : 'password';
      });
      wrap.appendChild(btn);
    });

    
    var usingKeyboard = false;
    window.addEventListener('keydown', function(e){ if(e.key === 'Tab'){ usingKeyboard = true; document.documentElement.classList.add('using-keyboard'); } });
    window.addEventListener('mousedown', function(){ usingKeyboard = false; document.documentElement.classList.remove('using-keyboard'); });

  }catch(e){}
})();
