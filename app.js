let cart = JSON.parse(localStorage.getItem('cart')) || [];

// إضافة منتج للسلة مع الصورة
function addToCart(name, price, img) {
  cart.push({ name, price, img });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// تحديث عداد السلة
function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = cart.length;
}

// عرض السلة
function renderCart() {
  const container = document.getElementById('cart-items');
  const emptyMsg = document.getElementById('empty-cart-msg');
  container.innerHTML = '';

  if (cart.length === 0) {
    if (emptyMsg) emptyMsg.style.display = 'block';
    return;
  } else {
    if (emptyMsg) emptyMsg.style.display = 'none';
  }

  cart.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}" width="100">
      <p>${item.name} - ${item.price} جنيه</p>
      <button onclick="removeFromCart(${index})">حذف</button>
    `;
    container.appendChild(div);
  });
}

// حذف منتج من السلة
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// تحميل المنتجات حسب القسم
function loadProducts(containerId, products) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  products.forEach(product => {
    const div = document.createElement('div');
    div.classList.add('product');
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.desc}</p>
      <span class="price">${product.price} جنيه</span>
      <button onclick="addToCart('${product.name}', ${product.price}, '${product.img}')">أضف للسلة</button>
    `;
    container.appendChild(div);
  });
}

// تعريف المنتجات حسب الصور عندك
const menProducts = [
  { name: 'شراب رياضي 1', desc: 'شراب رجالي رياضي خامة قطن 100%', price: 50, img: 'images/men/sport1.jpg' },
  { name: 'شراب رياضي 2', desc: 'شراب رجالي كلاسيك', price: 40, img: 'images/men/sport2.jpg' }
];

const womenProducts = [
  { name: 'شراب وردي 1', desc: 'شراب حريمي ناعم', price: 45, img: 'images/women/pink1.jpg' },
  { name: 'شراب وردي 2', desc: 'شراب حريمي كلاسيك', price: 50, img: 'images/women/pink2.jpg' }
];

const kidsProducts = [
  { name: 'شراب أطفال 1', desc: 'شراب للأطفال بخامة ناعمة', price: 35, img: 'images/kids/kid1.jpg' }
];

// تنفيذ عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();
  loadProducts('men-products', menProducts);
  loadProducts('women-products', womenProducts);
  loadProducts('kids-products', kidsProducts);
});
