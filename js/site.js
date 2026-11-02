// Paulo Esteves — site interactions
(function(){
  // Links externos abrem em nova aba, preservando a página atual.
  document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach(function(a){
    try{ if(new URL(a.href).host !== location.host){ a.target="_blank"; a.rel="noopener noreferrer"; } }catch(e){}
  });
  // Dropdown menus (click to open; hover also works via CSS if desired)
  document.querySelectorAll('.nav-item[data-menu] > a').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault(); e.stopPropagation();
      var item = a.parentElement;
      var open = item.classList.contains('open');
      document.querySelectorAll('.nav-item.open').forEach(function(i){ i.classList.remove('open'); });
      if(!open) item.classList.add('open');
    });
  });
  document.addEventListener('click', function(){
    document.querySelectorAll('.nav-item.open').forEach(function(i){ i.classList.remove('open'); });
  });

  // Fullscreen toggle for embedded artifacts (enter / close)
  function fsCurrent(){ return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function updateFsBtns(){
    document.querySelectorAll('.scrolly [data-fs]').forEach(function(b){
      var el = b.closest('.scrolly');
      var open = b.getAttribute('data-fs-close') || 'Fechar';
      var shut = b.getAttribute('data-fs-open') || 'Tela cheia';
      b.textContent = (fsCurrent() === el) ? open : shut;
    });
  }
  document.querySelectorAll('[data-fs]').forEach(function(b){
    b.addEventListener('click', function(){
      var el = b.closest('.scrolly'); if(!el) return;
      if(fsCurrent() === el){
        (document.exitFullscreen || document.webkitExitFullscreen || function(){}).call(document);
      } else {
        var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
        if(fn) fn.call(el);
      }
    });
  });
  document.addEventListener('fullscreenchange', updateFsBtns);
  document.addEventListener('webkitfullscreenchange', updateFsBtns);

  // Publications: sortable table + filter by área de pesquisa and tipo
  var table = document.getElementById('pubtable');
  if(table){
    var tbody = table.tBodies[0];
    var area = 'all', type = 'all';
    function apply(){
      var shown = 0;
      [].forEach.call(tbody.rows, function(r){
        var areas = (r.getAttribute('data-area') || '').split(' ');
        var okA = area === 'all' || areas.indexOf(area) >= 0;
        var okT = type === 'all' || r.getAttribute('data-type') === type;
        var ok = okA && okT; r.style.display = ok ? '' : 'none'; if(ok) shown++;
      });
      var empty = document.getElementById('pub-empty');
      if(empty) empty.style.display = shown ? 'none' : '';
    }
    function wire(sel, set){
      document.querySelectorAll(sel).forEach(function(c){
        c.addEventListener('click', function(){
          document.querySelectorAll(sel).forEach(function(x){ x.classList.remove('on'); });
          c.classList.add('on'); set(c.getAttribute('data-val')); apply();
        });
      });
    }
    wire('[data-filter="area"]', function(v){ area = v; });
    wire('[data-filter="type"]', function(v){ type = v; });
    // Preselect área from ?area= in the URL (link from a research-area page)
    var params = new URLSearchParams(location.search);
    var pa = params.get('area');
    if(pa){
      var chip = document.querySelector('[data-filter="area"][data-val="'+pa+'"]');
      if(chip){
        document.querySelectorAll('[data-filter="area"]').forEach(function(x){ x.classList.remove('on'); });
        chip.classList.add('on'); area = pa; apply();
      }
    }
    // Sortable column headers
    var asc = {};
    table.querySelectorAll('th[data-k]').forEach(function(th){
      th.addEventListener('click', function(){
        var k = +th.getAttribute('data-k');
        var dir = asc[k] = !asc[k];
        var rows = [].slice.call(tbody.rows);
        rows.sort(function(a, b){
          var x = a.cells[k].innerText.trim(), y = b.cells[k].innerText.trim();
          return dir ? x.localeCompare(y, 'pt', {numeric:true}) : y.localeCompare(x, 'pt', {numeric:true});
        });
        rows.forEach(function(r){ tbody.appendChild(r); });
      });
    });
  }
})();
