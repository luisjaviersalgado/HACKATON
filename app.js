// Product dataset
const products = [
  {
    id: 1,
    name: "Margarita Glow",
    price: 28000,
    category: "cocktails",
    description: "Tequila, limón y licor de naranja con escarcha de sal.",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Mojito Night",
    price: 26000,
    category: "cocktails",
    description: "Ron blanco, hierbabuena, limón y soda.",
    image:
      "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Cosmopolitan Neon",
    price: 30000,
    category: "cocktails",
    description: "Vodka, cranberry y limón.",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Sunset Tropical",
    price: 18000,
    category: "mocktails",
    description: "Mango, naranja y granadina.",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Berry Glow",
    price: 19000,
    category: "mocktails",
    description: "Fresa, mora y limón.",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Pink Lemonade",
    price: 17000,
    category: "mocktails",
    description: "Limón rosado y soda.",
    image:
      "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Nachos NightGlow",
    price: 22000,
    category: "snacks",
    description: "Nachos con queso cheddar y guacamole.",
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Mini Burgers",
    price: 24000,
    category: "snacks",
    description: "Pequeñas hamburguesas con queso.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    name: "Alitas BBQ",
    price: 25000,
    category: "snacks",
    description: "Alitas con salsa barbacoa.",
    image:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80"
  }
];

const STORAGE_KEY = "nightglow-cart";
let currentFilter = "all";

/**
 * Get cart from localStorage.
 */
function getCart() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

/**
 * Save cart in localStorage.
 */
function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

/**
 * Render catalog products.
 */
function renderProducts(filter = "all") {
  const container = document.getElementById("product-list");

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.category === filter);

  container.innerHTML = filteredProducts
    .map(
      (product) => `
        <div class="col-12 col-md-6 col-lg-4">
          <div class="product-card">
            <img src="${product.image}" alt="${product.name}" />
            <div class="card-body">
              <div class="product-tag">${product.category}</div>
              <h3 class="product-name">${product.name}</h3>
              <p class="product-description">${product.description}</p>
              <p class="product-price">$${product.price.toLocaleString("es-CO")}</p>
              <button class="btn-add-cart" data-id="${product.id}">
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      `
    )
    .join("");
}

/**
 * Add product to cart.
 */
function addToCart(productId) {
  const cart = getCart();
  const selectedProduct = products.find((product) => product.id === productId);
  const existingProduct = cart.find((item) => item.id === productId);

  if (!selectedProduct) {
    return;
  }

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      ...selectedProduct,
      quantity: 1
    });
  }

  saveCart(cart);
  renderCart();
}

/**
 * Remove product from cart.
 */
function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCart();
}

/**
 * Clear full cart.
 */
function clearCart() {
  saveCart([]);
  renderCart();
}

/**
 * Render cart.
 */
function renderCart() {
  const cart = getCart();
  const cartItemsElement = document.getElementById("cart-items");
  const cartTotalElement = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartItemsElement.innerHTML =
      '<p class="text-secondary mb-0">Tu carrito está vacío.</p>';
    cartTotalElement.textContent = "$0";
    return;
  }

  cartItemsElement.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <div>
            <h5 class="mb-1">${item.name}</h5>
            <p class="mb-1 text-secondary">Cantidad: ${item.quantity}</p>
            <p class="mb-0 text-info">$${(item.price * item.quantity).toLocaleString("es-CO")}</p>
          </div>
          <button class="btn-remove" data-id="${item.id}">
            Eliminar
          </button>
        </div>
      `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotalElement.textContent = `$${total.toLocaleString("es-CO")}`;
}

/**
 * Bind all click events.
 */
function bindEvents() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest(".btn-add-cart");
    const removeButton = event.target.closest(".btn-remove");
    const filterButton = event.target.closest(".filter-btn");
    const clearButton = event.target.closest("#clear-cart-btn");

    if (addButton) {
      const productId = Number(addButton.dataset.id);
      addToCart(productId);
      return;
    }

    if (removeButton) {
      const productId = Number(removeButton.dataset.id);
      removeFromCart(productId);
      return;
    }

    if (filterButton) {
      currentFilter = filterButton.dataset.filter;

      document.querySelectorAll(".filter-btn").forEach((button) => {
        button.classList.remove("active");
      });

      filterButton.classList.add("active");
      renderProducts(currentFilter);
      return;
    }

    if (clearButton) {
      clearCart();
    }
  });
}

/**
 * Initialize app.
 */
function init() {
  renderProducts();
  renderCart();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);