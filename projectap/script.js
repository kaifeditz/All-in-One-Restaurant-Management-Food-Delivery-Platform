// let cart = [];

function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  const hamburger = document.querySelector(".hamburger");
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
}

function closeMenu() {
  const navLinks = document.getElementById("navLinks");
  const hamburger = document.querySelector(".hamburger");
  navLinks.classList.remove("active");
  hamburger.classList.remove("active");
}

function addToCart(name, price) {
  const existingItem = cart.find((item) => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  updateCart();

  // Show cart sidebar automatically
  const cartSidebar = document.getElementById("cartSidebar");
  cartSidebar.classList.add("active");

  // Add bounce animation to cart count
  const cartCount = document.getElementById("cartCount");
  cartCount.style.animation = "none";
  setTimeout(() => {
    cartCount.style.animation = "bounce 0.5s ease";
  }, 10);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateQuantity(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    removeFromCart(index);
  } else {
    updateCart();
  }
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItems.innerHTML = `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛒</div>
                        <p>Your cart is empty</p>
                    </div>
                `;
    cartCount.textContent = "0";
    cartTotal.textContent = "₹0";
    return;
  }

  let total = 0;
  let itemCount = 0;

  cartItems.innerHTML = cart
    .map((item, index) => {
      total += item.price * item.quantity;
      itemCount += item.quantity;
      return `
                    <div class="cart-item" style="animation: slideInRight 0.3s ease;">
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p>₹${item.price}</p>
                        </div>
                        <div class="cart-item-controls">
                            <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        </div>
                    </div>
                `;
    })
    .join("");

  cartCount.textContent = itemCount;
  cartTotal.textContent = `₹${total}`;
}

function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar");
  cartSidebar.classList.toggle("active");
  closeMenu(); // Close mobile menu if open
}

// Animation for cart items
const style = document.createElement("style");
style.textContent = `
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
document.head.appendChild(style);

// Close menu when clicking outside
document.addEventListener("click", function (event) {
  const navLinks = document.getElementById("navLinks");
  const hamburger = document.querySelector(".hamburger");
  const isClickInsideNav = navLinks.contains(event.target);
  const isClickOnHamburger = hamburger.contains(event.target);

  if (
    !isClickInsideNav &&
    !isClickOnHamburger &&
    navLinks.classList.contains("active")
  ) {
    closeMenu();
  }
});
