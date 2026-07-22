// Data del Catálogo
const productos = [
  {
    id: 1,
    nombre: "Pay de Limón",
    categoria: "pays",
    precio: 35.00,
    descripcion: "Base crocante de galleta con crema suave de limón y merengue suizo horneado.",
    imagen: "images/pay-limon.jpg"
  },
  {
    id: 2,
    nombre: "Torta Húmeda de Chocolate",
    categoria: "tortas",
    precio: 60.00,
    descripcion: "Bizcocho de cacao premium bañado en fudge artesanal y chispas de chocolate.",
    imagen: "images/torta-chocolate.jpg"
  },
  {
    id: 3,
    nombre: "Keke de Naranja y Arándanos",
    categoria: "kekes",
    precio: 25.00,
    descripcion: "Esponjoso keke casero preparado con jugo natural de naranja y arándanos frescos.",
    imagen: "images/keke-naranja.jpg"
  },
  {
    id: 4,
    nombre: "Ciento de Bocaditos Mixtos",
    categoria: "bocaditos",
    precio: 45.00,
    descripcion: "50 alfajorcitos de manjar blanco + 50 empanaditas de carne.",
    imagen: "images/bocaditos-mixtos.jpg"
  }
];

const catalog = document.getElementById('catalog');
const filterBtns = document.querySelectorAll('.filter-btn');

// Renderizar Productos
function renderProducts(items) {
  catalog.innerHTML = items.map(p => `
    <div class="card" onclick="openModal(${p.id})">
      <img src="${p.imagen}" alt="${p.nombre}">
      <div class="card-info">
        <h3>${p.nombre}</h3>
        <p class="price">S/ ${p.precio.toFixed(2)}</p>
      </div>
    </div>
  `).join('');
}

// Filtros por Categoria
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const cat = btn.dataset.category;
    if (cat === 'todos') {
      renderProducts(productos);
    } else {
      const filtered = productos.filter(p => p.categoria === cat);
      renderProducts(filtered);
    }
  });
});

// Modal y WhatsApp API
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
let selectedProduct = null;

function openModal(id) {
  selectedProduct = productos.find(p => p.id === id);
  document.getElementById('modalImg').src = selectedProduct.imagen;
  document.getElementById('modalTitle').textContent = selectedProduct.nombre;
  document.getElementById('modalDesc').textContent = selectedProduct.descripcion;
  document.getElementById('modalPrice').textContent = `Precio: S/ ${selectedProduct.precio.toFixed(2)}`;
  modal.classList.remove('hidden');
}

closeModal.onclick = () => modal.classList.add('hidden');

document.getElementById('modalWspBtn').onclick = () => {
  const telefono = "51987654321"; // Coloca tu número con código de país
  const mensaje = `Hola, quisiera realizar el pedido de: *${selectedProduct.nombre}* (Precio: S/ ${selectedProduct.precio.toFixed(2)}). ¿Tienen disponibilidad?`;
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, '_blank');
};

// Carga Inicial
renderProducts(productos);