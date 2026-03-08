const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");
const revealItems = document.querySelectorAll(".reveal");
const addButtons = document.querySelectorAll(".add-cart");
const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const cart = [];

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    mainNav.classList.toggle("show");
  });
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    const selected = chip.dataset.filter;

    cards.forEach((card) => {
      const match = selected === "all" || card.dataset.category === selected;
      card.style.display = match ? "block" : "none";
    });
  });
});

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

if (cartButton) cartButton.addEventListener("click", openCart);
if (closeCart) closeCart.addEventListener("click", closeCartDrawer);
if (overlay) overlay.addEventListener("click", closeCartDrawer);

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    cart.push({ name, price });
    renderCart();
    openCart();
  });
});

function renderCart() {
  if (!cartItems || !cartCount || !cartTotal) return;
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name}</span><strong>$${item.price.toFixed(2)}</strong>`;
    cartItems.appendChild(li);
  });

  cartCount.textContent = String(cart.length);
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("show"));
}
