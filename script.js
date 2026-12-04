const products = [
  { id: 'acetaminophen-500', name: 'Acetaminophen 500 mg', description: 'Alivio temporal del dolor leve a moderado y reducción de la fiebre.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a681004-es.html', category: 'Analgésicos', price: 2000, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'ibuprofeno-400', name: 'Ibuprofeno 400 mg', description: 'Alivio de dolor, fiebre e inflamación.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a682159-es.html', category: 'Analgésicos', price: 3500, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'ibuprofeno-800', name: 'Ibuprofeno 800 mg', description: 'Alivio de dolor, fiebre e inflamación.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a682159-es.html', category: 'Analgésicos', price: 4000, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'amoxicilina-500', name: 'Amoxicilina 500 mg', description: 'Para ciertas infecciones bacterianas, según diagnóstico profesional. No sirve para infecciones virales.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a685001-es.html', category: 'Antiinfecciosos', price: 8000, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'amoxicilina-250-suspension', name: 'Amoxicilina 250 mg suspensión', description: 'Para ciertas infecciones bacterianas, según diagnóstico profesional. No sirve para infecciones virales.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a685001-es.html', category: 'Antiinfecciosos', price: 14800, icon: 'liquid', badge: 'Suspensión', color: '#e7f2fb' },
  { id: 'trimetroprim-sulfa-suspension', name: 'Trimetoprim + sulfametoxazol suspensión', description: 'Tratamiento de algunas infecciones bacterianas, bajo diagnóstico profesional.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a684026-es.html', category: 'Antiinfecciosos', price: 24800, icon: 'liquid', badge: 'Suspensión', color: '#e9f1fa' },
  { id: 'eutarpan', name: 'Eutarpan', description: 'Alivio de síntomas de alergia, como estornudos, secreción nasal y picazón.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a697038-es.html', category: 'Otros', price: 19800, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'actaminophen-jarabe', name: 'Acetaminofén jarabe', description: 'Alivio temporal del dolor y la fiebre. Confirma el principio activo y la concentración del envase.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a681004-es.html', category: 'Analgésicos', price: 7500, icon: 'liquid', badge: 'Jarabe', color: '#e9f1fa' },
  { id: 'clorferiramina-suspension', name: 'Clorfeniramina suspensión', description: 'Puede aliviar síntomas de alergia, como estornudos y secreción nasal.', source: 'https://medlineplus.gov/spanish/ency/patientinstructions/000549.htm', category: 'Respiratorio', price: 6500, icon: 'liquid', badge: 'Suspensión', color: '#e7f2fb' },
  { id: 'lansoprazol', name: 'Lansoprazol', description: 'Se usa para afecciones relacionadas con el ácido gástrico, como reflujo y úlceras.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a695020-es.html', category: 'Otros', price: 19000, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'metronidazol-500', name: 'Metronidazol 500 mg', description: 'Para ciertas infecciones diagnosticadas; su indicación depende del tipo de infección.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a689011-es.html', category: 'Antiinfecciosos', price: 3000, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'naproxeno-500', name: 'Naproxeno 500 mg', description: 'Alivio de dolor, fiebre e inflamación.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a681029-es.html', category: 'Analgésicos', price: 6000, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'naproxeno-250', name: 'Naproxeno 250 mg', description: 'Alivio de dolor, fiebre e inflamación.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a681029-es.html', category: 'Analgésicos', price: 3500, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'nistatina-suspension', name: 'Nistatina suspensión', description: 'Para ciertas infecciones por hongos en la boca y el aparato digestivo.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a682758-es.html', category: 'Antiinfecciosos', price: 12800, icon: 'liquid', badge: 'Suspensión', color: '#e9f1fa' },
  { id: 'montelukast', name: 'Montelukast', description: 'Ayuda a prevenir síntomas de asma y rinitis alérgica; no sirve para una crisis súbita de asma.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a600014-es.html', category: 'Respiratorio', price: 31800, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'salbutamol-inhalador', name: 'Salbutamol inhalador', description: 'Para prevenir o aliviar dificultad respiratoria asociada a ciertas enfermedades pulmonares.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a682145-es.html', category: 'Respiratorio', price: 21800, icon: 'inhaler', badge: 'Inhalador', color: '#e9f1fa' },
  { id: 'sulfato-ferroso', name: 'Sulfato ferroso', description: 'Suplemento de hierro para tratar o prevenir anemia por falta de hierro, según valoración.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a682778-es.html', category: 'Otros', price: 1500, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'meloxicam-7-5', name: 'Meloxicam 7.5 mg', description: 'Alivio de dolor e inflamación en ciertas afecciones articulares.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a601242-es.html', category: 'Analgésicos', price: 14800, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'meloxicam-15', name: 'Meloxicam 15 mg', description: 'Alivio de dolor e inflamación en ciertas afecciones articulares.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a601242-es.html', category: 'Analgésicos', price: 24800, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'meloxicam-ampolla', name: 'Meloxicam ampolla', description: 'Para dolor e inflamación en algunos cuadros; la indicación y aplicación corresponden a personal de salud.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a601242-es.html', category: 'Analgésicos', price: 13000, icon: 'ampoule', badge: 'Ampolla', color: '#e9f1fa' },
  { id: 'sulfadiazina-plata', name: 'Sulfadiazina de plata', description: 'Coadyuvante en el manejo clínico de ciertas quemaduras; usar solo bajo indicación profesional.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a682598-es.html', category: 'Antiinfecciosos', price: 15800, icon: 'liquid', badge: '', color: '#e7f2fb' },
  { id: 'sildenafil-50', name: 'Sildenafil 50 mg', description: 'Se prescribe para tratar la disfunción eréctil bajo valoración profesional.', source: 'https://medlineplus.gov/druginfo/meds/a699015.html', category: 'Otros', price: 5000, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'sildenafil-100', name: 'Sildenafil 100 mg', description: 'Se prescribe para tratar la disfunción eréctil bajo valoración profesional.', source: 'https://medlineplus.gov/druginfo/meds/a699015.html', category: 'Otros', price: 23000, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'metoclopramida', name: 'Metoclopramida', description: 'Se usa para reflujo gastroesofágico y vaciado gástrico lento, bajo prescripción.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a684035-es.html', category: 'Otros', price: 6000, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'metoclopramida-gotas', name: 'Metoclopramida gotas', description: 'Se usa para reflujo gastroesofágico y vaciado gástrico lento, bajo prescripción.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a684035-es.html', category: 'Otros', price: 11800, icon: 'liquid', badge: 'Gotas', color: '#e7f2fb' },
  { id: 'loperamida', name: 'Loperamida', description: 'Ayuda a controlar temporalmente la diarrea; consulta si empeora o persiste.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a682280-es.html', category: 'Otros', price: 6000, icon: 'tablet', badge: '', color: '#e9f1fa' },
  { id: 'sertralina-50', name: 'Sertralina 50 mg', description: 'Tratamiento prescrito para depresión y algunos trastornos de ansiedad.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a697048-es.html', category: 'Otros', price: 22800, icon: 'tablet', badge: '', color: '#e7f2fb' },
  { id: 'metformina-850', name: 'Metformina 850 mg', description: 'Ayuda a controlar la glucosa en sangre en personas con diabetes tipo 2.', source: 'https://medlineplus.gov/spanish/druginfo/meds/a696005-es.html', category: 'Otros', price: 36900, icon: 'tablet', badge: '', color: '#e9f1fa' },
];

const money = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const deliveryMinimum = 30000;
const productIconTypes = new Set(['tablet', 'liquid', 'inhaler', 'ampoule']);
const homeView = document.querySelector('#inicio');
const articlesView = document.querySelector('#articulos');
const grid = document.querySelector('#product-grid');
const emptyState = document.querySelector('#empty-state');
const searchInput = document.querySelector('#search');
const categoryButtons = [...document.querySelectorAll('.category-chip')];
const cartDrawer = document.querySelector('#cart-drawer');
const cartBackdrop = document.querySelector('#drawer-backdrop');
const cartItems = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const drawerBottom = document.querySelector('#drawer-bottom');
const cartCount = document.querySelector('#cart-count');
const toast = document.querySelector('#toast');
const shippingProgress = document.querySelector('#shipping-progress');
const shippingProgressMessage = document.querySelector('#shipping-progress-message');
const shippingProgressAmount = document.querySelector('#shipping-progress-amount');
const shippingProgressBar = document.querySelector('#shipping-progress-bar');
const shippingProgressFill = document.querySelector('#shipping-progress-fill');
let activeCategory = 'Todos';
let lastFocusedElement = null;
let toastTimer;
let cart = readCart();

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('pharma-paisa-cart') || '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([id, qty]) => products.some(product => product.id === id) && Number.isInteger(qty) && qty > 0 && qty <= 99));
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem('pharma-paisa-cart', JSON.stringify(cart));
  } catch {
    showToast('No pudimos guardar el carrito en este navegador.');
  }
}

function productIcon(product) {
  const icon = productIconTypes.has(product.icon) ? product.icon : 'tablet';
  return `<svg class="pharma-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#icon-${icon}"></use></svg>`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase('es');
  const visibleProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase('es').includes(query);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card" style="animation-delay:${index * 35}ms">
      <div class="product-art" style="--product-bg:${product.color}">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <span class="product-symbol" aria-hidden="true">${productIcon(product)}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <div class="product-name-row"><h3 class="product-name">${product.name}</h3></div>
        <p class="product-description"><b>Uso general:</b> ${product.description}</p>
        <a class="med-source" href="${product.source}" target="_blank" rel="noopener noreferrer">Fuente de información ↗</a>
        <div class="product-buy-row"><span class="product-price">${money.format(product.price)}</span><button class="add-button" data-add="${product.id}" type="button" aria-label="Agregar ${product.name} al carrito">+</button></div>
      </div>
    </article>`).join('');

  emptyState.hidden = visibleProducts.length > 0;
  grid.hidden = visibleProducts.length === 0;
  document.querySelector('#all-product-count').textContent = String(products.length).padStart(2, '0');
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const itemCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce((sum, [id, quantity]) => sum + products.find(product => product.id === id).price * quantity, 0);

  cartCount.textContent = itemCount > 99 ? '99+' : String(itemCount);
  document.querySelector('#drawer-item-count').textContent = `(${itemCount})`;
  document.querySelector('#cart-subtotal').textContent = money.format(subtotal);
  const progressAmount = Math.min(subtotal, deliveryMinimum);
  const deliveryReady = subtotal >= deliveryMinimum;
  shippingProgressMessage.textContent = deliveryReady
    ? '¡Ya alcanzaste el mínimo para domicilio!'
    : `Te faltan ${money.format(deliveryMinimum - subtotal)} para el domicilio`;
  shippingProgressAmount.textContent = `${money.format(progressAmount)} de ${money.format(deliveryMinimum)}`;
  shippingProgressBar.setAttribute('aria-valuenow', String(progressAmount));
  shippingProgressFill.style.width = `${(progressAmount / deliveryMinimum) * 100}%`;
  shippingProgress.classList.toggle('complete', deliveryReady);
  cartEmpty.hidden = entries.length > 0;
  drawerBottom.hidden = entries.length === 0;
  cartItems.hidden = entries.length === 0;

  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = products.find(item => item.id === id);
    return `<article class="cart-line">
      <div class="cart-line-art" style="--product-bg:${product.color}" aria-hidden="true">${productIcon(product)}</div>
      <div><h3>${product.name}</h3><span class="cart-line-price">${money.format(product.price)} c/u</span>
        <div class="quantity-control" aria-label="Cantidad de ${product.name}">
          <button type="button" data-quantity="${id}" data-delta="-1" aria-label="Quitar una unidad de ${product.name}">−</button><span>${quantity}</span>
          <button type="button" data-quantity="${id}" data-delta="1" aria-label="Agregar una unidad de ${product.name}">+</button>
        </div>
      </div>
      <div><div class="cart-line-total">${money.format(product.price * quantity)}</div><button class="remove-item" data-remove="${id}" type="button" aria-label="Quitar ${product.name} del carrito">Quitar</button></div>
    </article>`;
  }).join('');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  if ((cart[id] || 0) >= 99) {
    showToast('Puedes agregar hasta 99 unidades de cada producto.');
    return;
  }
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  showToast(`${product.name} agregado al carrito`);
}

function openCart() {
  lastFocusedElement = document.activeElement;
  cartDrawer.inert = false;
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartBackdrop.hidden = false;
  document.body.classList.add('drawer-open');
  requestAnimationFrame(() => {
    cartBackdrop.classList.add('visible');
    cartDrawer.classList.add('open');
    document.querySelector('#cart-close').focus();
  });
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('visible');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartDrawer.inert = true;
  document.body.classList.remove('drawer-open');
  setTimeout(() => { cartBackdrop.hidden = true; }, 220);
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

function syncPageView() {
  const hash = window.location.hash;
  const catalogHashes = ['#articulos', '#categorias', '#productos'];
  const showCatalog = catalogHashes.includes(hash);

  homeView.hidden = showCatalog;
  articlesView.hidden = !showCatalog;

  const target = hash === '#categorias'
    ? document.querySelector('#categorias')
    : hash === '#productos'
      ? document.querySelector('#productos')
      : showCatalog ? articlesView : homeView;
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  requestAnimationFrame(() => target.scrollIntoView({ behavior, block: 'start' }));
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addToCart(button.dataset.add);
});

cartItems.addEventListener('click', event => {
  const quantityButton = event.target.closest('[data-quantity]');
  const removeButton = event.target.closest('[data-remove]');
  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    const nextQuantity = (cart[id] || 0) + Number(quantityButton.dataset.delta);
    if (nextQuantity <= 0) delete cart[id];
    else cart[id] = Math.min(nextQuantity, 99);
    saveCart();
    renderCart();
  }
  if (removeButton) {
    delete cart[removeButton.dataset.remove];
    saveCart();
    renderCart();
  }
});

categoryButtons.forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  categoryButtons.forEach(chip => {
    const selected = chip === button;
    chip.classList.toggle('active', selected);
    chip.setAttribute('aria-pressed', String(selected));
  });
  renderProducts();
}));

searchInput.addEventListener('input', renderProducts);
document.querySelector('#cart-open').addEventListener('click', openCart);
document.querySelector('#cart-close').addEventListener('click', closeCart);
document.querySelector('#continue-shopping').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && cartDrawer.classList.contains('open')) closeCart();
});
document.querySelector('#checkout').addEventListener('click', () => {
  showToast('Demo de tienda: conecta una pasarela para recibir pagos.');
});

window.addEventListener('hashchange', syncPageView);
syncPageView();
renderProducts();
renderCart();
