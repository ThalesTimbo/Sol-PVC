 // Global JS for Sol PVC site
 (function(){
   // Mobile nav toggle
   var toggle = document.querySelector('.nav__toggle');
   var links = document.querySelector('.nav__links');
   if(toggle && links){
     toggle.addEventListener('click', function(){
       links.classList.toggle('open');
     });
   }

   // Reveal on scroll
   var observer;
   if('IntersectionObserver' in window){
     observer = new IntersectionObserver(function(entries){
       entries.forEach(function(entry){
         if(entry.isIntersecting){ entry.target.classList.add('in'); observer.unobserve(entry.target); }
       });
     }, { threshold: 0.12 });
     document.querySelectorAll('.reveal').forEach(function(el){ observer.observe(el); });
   } else {
     document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
   }

   // Produtos: filter by category
   var filterChips = document.querySelectorAll('[data-filter]');
   var productCards = document.querySelectorAll('[data-category]');
   function applyFilter(category){
     productCards.forEach(function(card){
       var c = card.getAttribute('data-category');
       var ok = (category === 'all' || c === category);
       card.style.display = ok ? '' : 'none';
     });
   }
   filterChips.forEach(function(chip){
     chip.addEventListener('click', function(){
       filterChips.forEach(function(c){ c.classList.remove('active'); });
       chip.classList.add('active');
       applyFilter(chip.getAttribute('data-filter'));
     });
   });

   // Produtos: search
   var searchInput = document.querySelector('.search-input');
   if(searchInput){
     searchInput.addEventListener('input', function(){
       var q = searchInput.value.toLowerCase().trim();
       productCards.forEach(function(card){
         var text = (card.textContent || '').toLowerCase();
         var match = text.indexOf(q) !== -1;
         // Also respect current active filter
         var active = document.querySelector('.filter-chip.active');
         var category = active ? active.getAttribute('data-filter') : 'all';
         var c = card.getAttribute('data-category');
         var okCat = (category === 'all' || c === category);
         card.style.display = (match && okCat) ? '' : 'none';
       });
     });
   }

   // Onde Encontrar: Leaflet map initialization if present
   function initMap(){
     if(!window.L){ return; }
     var mapEl = document.getElementById('map');
     if(!mapEl){ return; }
     var map = L.map('map').setView([-23.5505, -46.6333], 5); // Brazil view
     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
       maxZoom: 19,
       attribution: '&copy; OpenStreetMap'
     }).addTo(map);
     var distributors = [
       { name:'Distribuidor SP', coords:[-23.5505, -46.6333] },
       { name:'Distribuidor RJ', coords:[-22.9068, -43.1729] },
       { name:'Distribuidor PR', coords:[-25.4284, -49.2733] }
     ];
     distributors.forEach(function(d){ L.marker(d.coords).addTo(map).bindPopup('<strong>'+d.name+'</strong>'); });
   }
   if(document.getElementById('map')){ initMap(); }

 })();

