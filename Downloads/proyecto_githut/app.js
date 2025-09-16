
// Datos simulados de juegos
const juegos = [
  { id:1, titulo:'Neon Strike', genero:'accion', rating:4.7, img:'https://images.unsplash.com/photo-1605901309584-818e25960a8b?q=80&w=1200&auto=format&fit=crop' },
  { id:2, titulo:'Sky Adventures', genero:'aventura', rating:4.5, img:'https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=1200&auto=format&fit=crop' },
  { id:3, titulo:'Night Riders', genero:'carreras', rating:4.3, img:'https://images.unsplash.com/photo-1520975693411-58b1f2b2f4b4?q=80&w=1200&auto=format&fit=crop' },
  { id:4, titulo:'Pixel Legends', genero:'retro', rating:4.8, img:'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop' },
  { id:5, titulo:'Quantum Arena', genero:'accion', rating:4.6, img:'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop' },
  { id:6, titulo:'Mystic Isles', genero:'aventura', rating:4.4, img:'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop' },
  { id:7, titulo:'Turbo Drift', genero:'carreras', rating:4.2, img:'https://images.unsplash.com/photo-1517602302552-471fe67acf66?q=80&w=1200&auto=format&fit=crop' },
  { id:8, titulo:'RetroWave 88', genero:'retro', rating:4.9, img:'https://images.unsplash.com/photo-1520975714660-7104a46a2bd6?q=80&w=1200&auto=format&fit=crop' }
];

const grid = document.getElementById('grid');
const chips = document.querySelectorAll('.chip');
const input = document.getElementById('search');
const year = document.getElementById('year');
year.textContent = new Date().getFullYear();

// Render de tarjetas
function render(filter='all', term=''){
  const frag = document.createDocumentFragment();
  grid.innerHTML = '';
  juegos
    .filter(g=> filter==='all' ? true : g.genero===filter)
    .filter(g=> g.titulo.toLowerCase().includes(term.toLowerCase()))
    .forEach(g=>{
      const card = document.createElement('article');
      card.className='card';
      card.innerHTML = `
        <div class="card-img"><img src="${g.img}" alt="${g.titulo}" loading="lazy"></div>
        <div class="card-body">
          <div class="card-title">${g.titulo}</div>
          <div class="meta">
            <span class="pill">${g.genero}</span>
            <span>⭐ ${g.rating.toFixed(1)}</span>
          </div>
          <div class="card-actions">
            <button class="btn btn-primary">Jugar</button>
            <button class="btn btn-ghost">Detalles</button>
          </div>
        </div>`;
      frag.appendChild(card);
    });
  grid.appendChild(frag);
}

render();

// Filtros
chips.forEach(ch=> ch.addEventListener('click', ()=>{
  chips.forEach(c=>c.classList.remove('active'));
  ch.classList.add('active');
  render(ch.dataset.filter, input.value);
}));

// Búsqueda rápida
input.addEventListener('input', ()=>{
  const current = document.querySelector('.chip.active')?.dataset.filter || 'all';
  render(current, input.value);
});

// Atajo de teclado: /
window.addEventListener('keydown', (e)=>{
  if(e.key === '/'){
    e.preventDefault();
    input.focus();
  }
});

// Modo oscuro/claro (simple toggle que invierte ciertos colores)
const toggle = document.getElementById('toggleTheme');
let light = false;
toggle.addEventListener('click', ()=>{
  light = !light;
  document.body.style.background = light ? '#f5f7ff' : '';
  document.body.style.color = light ? '#0b0f1a' : '';
});
