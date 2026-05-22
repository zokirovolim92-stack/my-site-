// ============================================
// ONLINE BOOKSHOP - Complete JavaScript
// With Google Login, Maps & Reading History
// ============================================

// Book Data
const books = [
  {
    id: "growth-playbook",
    title: "The Growth Playbook",
    author: "Maya Karim",
    category: "Business",
    price: 14,
    cover: "📘",
    description: "A clear operating guide for audience growth, offers, and repeatable sales."
  },
  {
    id: "deep-focus",
    title: "Deep Focus Systems",
    author: "Jon Bell",
    category: "Wellness",
    price: 12,
    cover: "📗",
    description: "Practical routines for better attention, calmer workdays, and less context switching."
  },
  {
    id: "launch-weekend",
    title: "Launch Weekend",
    author: "Nora Lee",
    category: "Business",
    price: 16,
    cover: "📕",
    description: "Plan, write, publish, and sell a digital product in one focused weekend."
  },
  {
    id: "creative-habit",
    title: "The Creative Habit Kit",
    author: "Samira Stone",
    category: "Creativity",
    price: 11,
    cover: "📙",
    description: "Prompts, rituals, and templates for building a consistent creative practice."
  },
  {
    id: "ai-workflows",
    title: "AI Workflows for Teams",
    author: "Daniel Cho",
    category: "Tech",
    price: 18,
    cover: "📚",
    description: "A practical handbook for using AI in research, writing, support, and operations."
  },
  {
    id: "calm-planning",
    title: "Calm Weekly Planning",
    author: "Elena Rashid",
    category: "Wellness",
    price: 9,
    cover: "📖",
    description: "A gentle system for planning weeks that feel focused without becoming crowded."
  }
];

const bundle = {
  id: "creator-business-bundle",
  title: "Creator Business Bundle",
  author: "Chapterly",
  price: 49,
  cover: "📦",
  discount: "Save 35%"
};

// Payment Configuration
const PAYMENT_CONFIG = {
  stripePublicKey: "pk_test_YOUR_STRIPE_KEY_HERE",
  paypalClientId: "YOUR_PAYPAL_CLIENT_ID_HERE",
  googlePayMerchantId: "12345678901234567890",
  googlePayMerchantName: "Olimjon Books",
  apiEndpoint: "http://localhost:3000/api"
};

// State
let activeFilter = "All";
let searchTerm = "";
let cart = [];
let isProcessingPayment = false;
let currentUser = null;
let readingHistory = {};
let publishedBooks = [];
let map = null;
let userMarker = null;

// DOM Elements
const grid = document.querySelector("[data-book-grid]");
const searchInput = document.querySelector("[data-search]");
const filterButtons = document.querySelectorAll("[data-filter]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");

// Google Login Elements
const googleLoginContainer = document.getElementById("google-login-container");
const userProfile = document.querySelector("[data-user-profile]");
const userAvatar = document.getElementById("user-avatar");
const userName = document.getElementById("user-name");
const logoutButton = document.getElementById("logout-button");

// My Books Elements
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");
const purchasedGrid = document.querySelector("[data-purchased-grid]");
const readingGrid = document.querySelector("[data-reading-grid]");
const completedGrid = document.querySelector("[data-completed-grid]");
const clearHistoryButton = document.getElementById("clear-history-button");

// Maps Elements
const googleMapElement = document.getElementById("google-map");
const useLocationButton = document.getElementById("use-my-location");

// Publish Elements
const publishBookButton = document.getElementById("publish-book-button");
const publishModal = document.getElementById("publish-modal");
const publishForm = document.getElementById("publish-form");
const publishedGrid = document.querySelector("[data-published-grid]");
const noPublishedBooks = document.getElementById("no-published-books");
const publishBackdrop = document.querySelector("[data-close-publish]");

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function saveToLocalStorage() {
  localStorage.setItem("bookstoreCart", JSON.stringify(cart));
  localStorage.setItem("readingHistory", JSON.stringify(readingHistory));
  localStorage.setItem("publishedBooks", JSON.stringify(publishedBooks));
  if (currentUser) {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }
}

function loadFromLocalStorage() {
  const saved = localStorage.getItem("bookstoreCart");
  if (saved) {
    try {
      cart = JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load cart:", e);
      cart = [];
    }
  }

  const history = localStorage.getItem("readingHistory");
  if (history) {
    try {
      readingHistory = JSON.parse(history);
    } catch (e) {
      console.error("Failed to load reading history:", e);
      readingHistory = {};
    }
  }

  const published = localStorage.getItem("publishedBooks");
  if (published) {
    try {
      publishedBooks = JSON.parse(published);
    } catch (e) {
      console.error("Failed to load published books:", e);
      publishedBooks = [];
    }
  }

  const user = localStorage.getItem("currentUser");
  if (user) {
    try {
      currentUser = JSON.parse(user);
    } catch (e) {
      console.error("Failed to load user:", e);
    }
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getTotalQuantity() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToReadingHistory(bookId, status = "purchased") {
  if (!currentUser) {
    return;
  }

  if (!readingHistory[bookId]) {
    readingHistory[bookId] = {};
  }

  readingHistory[bookId] = {
    bookId,
    status,
    addedDate: new Date().toISOString(),
    completedDate: status === "completed" ? new Date().toISOString() : null
  };

  saveToLocalStorage();
  renderMyBooks();
}

function getBookById(id) {
  return books.find(book => book.id === id);
}

// ============================================
// GOOGLE LOGIN FUNCTIONS
// ============================================

function initializeGoogleLogin() {
  if (typeof google === 'undefined') {
    console.warn("Google API not loaded");
    return;
  }

  google.accounts.id.initialize({
    client_id: "YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com",
    callback: handleCredentialResponse
  });

  if (googleLoginContainer) {
    google.accounts.id.renderButton(
      googleLoginContainer,
      { theme: "outline", size: "large" }
    );
  }
}

function handleCredentialResponse(response) {
  const base64Url = response.credential.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));

  currentUser = JSON.parse(jsonPayload);
  console.log("User logged in:", currentUser);
  saveToLocalStorage();
  updateUserUI();
}

function updateUserUI() {
  if (currentUser) {
    if (googleLoginContainer) googleLoginContainer.style.display = "none";
    if (userProfile) userProfile.style.display = "flex";
    if (userAvatar) userAvatar.src = currentUser.picture || "https://via.placeholder.com/36";
    if (userName) userName.textContent = currentUser.name || "User";
    if (clearHistoryButton) clearHistoryButton.style.display = "inline-block";
    if (publishBookButton) publishBookButton.style.display = "inline-block";
  } else {
    if (googleLoginContainer) googleLoginContainer.style.display = "block";
    if (userProfile) userProfile.style.display = "none";
    if (clearHistoryButton) clearHistoryButton.style.display = "none";
    if (publishBookButton) publishBookButton.style.display = "none";
  }
  renderPublishedBooks();
}

function handleLogout() {
  currentUser = null;
  readingHistory = {};
  localStorage.removeItem("currentUser");
  localStorage.removeItem("readingHistory");
  saveToLocalStorage();
  updateUserUI();
  console.log("User logged out");
}

// ============================================
// PUBLISH BOOK FUNCTIONS
// ============================================

function showPublishModal() {
  if (!currentUser) {
    alert("Please login first to publish a book");
    return;
  }
  if (publishModal) {
    publishModal.style.display = "flex";
    publishModal.classList.add("open");
  }
}

function closePublishModal() {
  if (publishModal) {
    publishModal.classList.remove("open");
    setTimeout(() => {
      publishModal.style.display = "none";
      if (publishForm) publishForm.reset();
    }, 200);
  }
}

function handlePublishSubmit(e) {
  e.preventDefault();
  
  if (!currentUser) {
    alert("Please login first");
    return;
  }

  const title = document.getElementById("book-title").value;
  const description = document.getElementById("book-description").value;
  const category = document.getElementById("book-category").value;
  const price = parseFloat(document.getElementById("book-price").value);
  const pdfFile = document.getElementById("book-pdf").files[0];

  if (!title || !description || !category || !price || !pdfFile) {
    alert("Please fill all fields");
    return;
  }

  // Generate unique ID
  const bookId = `published-${Date.now()}`;

  // Create book object
  const newBook = {
    id: bookId,
    title: title,
    description: description,
    category: category,
    price: price,
    author: currentUser.name || "Unknown Author",
    authorEmail: currentUser.email,
    cover: "📕",
    isPublished: true,
    publishedDate: new Date().toISOString(),
    fileName: pdfFile.name
  };

  // Add to published books
  publishedBooks.unshift(newBook);
  saveToLocalStorage();
  
  alert(`✅ Book published successfully!\n\nTitle: ${title}\nPrice: $${price.toFixed(2)}\n\nYour book is now available for purchase!`);
  
  renderPublishedBooks();
  closePublishModal();
}

function renderPublishedBooks() {
  if (!publishedBooks || publishedBooks.length === 0) {
    if (publishedGrid) {
      publishedGrid.innerHTML = '';
    }
    if (noPublishedBooks) {
      noPublishedBooks.style.display = currentUser ? "none" : "block";
    }
    return;
  }

  const isDeveloper = currentUser?.email === "developer@olimjonbooks.com";

  if (publishedGrid) {
    publishedGrid.innerHTML = publishedBooks.map(book => {
      const devDiscount = isDeveloper ? 0.1 : 0;
      const discountedPrice = book.price * (1 - devDiscount);
      const showDiscount = devDiscount > 0;

      return `
        <article class="book-card">
          ${showDiscount ? `<span class="developer-discount">-10% OFF</span>` : ''}
          <div class="book-art">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='140'%3E%3Crect fill='%23e56f51' width='100' height='140'/%3E%3Ctext x='50' y='70' text-anchor='middle' dy='.3em' font-size='40' fill='white' font-family='Arial'%3E${book.cover}%3C/text%3E%3C/svg%3E" alt="${book.title}" loading="lazy" />
          </div>
          <div class="book-body">
            <div class="book-meta">${book.category}</div>
            <div class="book-title-row">
              <h3>${book.title}</h3>
              <span class="book-price">${showDiscount ? `<span class="price-with-discount"><span class="original-price">$${book.price.toFixed(2)}</span>$${discountedPrice.toFixed(2)}</span>` : `$${book.price.toFixed(2)}`}</span>
            </div>
            <p class="book-author">By ${book.author}</p>
            <p class="book-published-date">📅 ${new Date(book.publishedDate).toLocaleDateString()}</p>
            <p>${book.description}</p>
            <button class="primary-action full-width" type="button" data-add-published-book="${book.id}">Add to cart</button>
          </div>
        </article>
      `;
    }).join("");
  }

  if (noPublishedBooks) {
    noPublishedBooks.style.display = publishedBooks.length === 0 && !currentUser ? "block" : "none";
  }
}

// ============================================
// BOOK CATALOG FUNCTIONS
// ============================================

function getFilteredBooks() {
  return books.filter((book) => {
    const matchesFilter = activeFilter === "All" || book.category === activeFilter;
    const haystack = `${book.title} ${book.author} ${book.category} ${book.description}`.toLowerCase();
    return matchesFilter && haystack.includes(searchTerm.toLowerCase());
  });
}

function renderBooks() {
  const filteredBooks = getFilteredBooks();

  if (filteredBooks.length === 0) {
    grid.innerHTML = '<p class="book-meta" style="grid-column: 1/-1; text-align: center;">No books match your search.</p>';
    return;
  }

  grid.innerHTML = filteredBooks
    .map(
      (book) => `
        <article class="book-card">
          <div class="book-art">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='140'%3E%3Crect fill='%238fc9ae' width='100' height='140'/%3E%3Ctext x='50' y='70' text-anchor='middle' dy='.3em' font-size='40' fill='white' font-family='Arial'%3E${book.cover}%3C/text%3E%3C/svg%3E" alt="${book.title}" loading="lazy" />
          </div>
          <div class="book-body">
            <div class="book-meta">${book.category}</div>
            <div class="book-title-row">
              <h3>${book.title}</h3>
              <span class="book-price">${formatPrice(book.price)}</span>
            </div>
            <p class="book-author">By ${book.author}</p>
            <p>${book.description}</p>
            <button class="primary-action full-width" type="button" data-add-book="${book.id}">Add to cart</button>
          </div>
        </article>
      `
    )
    .join("");
}

// ============================================
// CART FUNCTIONS
// ============================================

function addToCart(item) {
  const existing = cart.find((cartItem) => cartItem.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveToLocalStorage();
  renderCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveToLocalStorage();
  renderCart();
}

function renderCart() {
  const total = getCartTotal();
  const quantity = getTotalQuantity();

  cartCount.textContent = quantity;
  cartTotal.textContent = formatPrice(total);
  cartEmpty.classList.toggle("show", cart.length === 0);

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-line">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='62' height='84'%3E%3Crect fill='%231e6f68' width='62' height='84'/%3E%3Ctext x='31' y='42' text-anchor='middle' dy='.3em' font-size='30' fill='white' font-family='Arial'%3E${item.cover}%3C/text%3E%3C/svg%3E" alt="${item.title}" />
          <div>
            <h3>${item.title}</h3>
            <p>${formatPrice(item.price)} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}</p>
          </div>
          <button class="remove-button" type="button" data-remove-book="${item.id}">Remove</button>
        </div>
      `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

// ============================================
// GOOGLE PAY FUNCTIONS
// ============================================

function initializeGooglePay() {
  if (typeof google === 'undefined' || !google.payments) {
    console.warn("Google Pay API not loaded");
    return;
  }

  const paymentsClient = new google.payments.api.PaymentsClient({
    environment: 'TEST' // Use 'PRODUCTION' for live
  });

  const paymentDataRequest = {
    apiVersion: 2,
    apiVersionMinor: 0,
    allowedPaymentMethods: [
      {
        type: 'CARD',
        parameters: {
          allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
          allowedCardNetworks: ['MASTERCARD', 'VISA']
        },
        tokenizationSpecification: {
          type: 'PAYMENT_GATEWAY',
          parameters: {
            gateway: 'stripe',
            'stripe:version': '2020-08',
            'stripe:publishableKey': PAYMENT_CONFIG.stripePublicKey
          }
        }
      }
    ],
    merchantInfo: {
      merchantId: PAYMENT_CONFIG.googlePayMerchantId,
      merchantName: PAYMENT_CONFIG.googlePayMerchantName
    },
    transactionInfo: {
      totalPriceStatus: 'ESTIMATED',
      totalPrice: formatPrice(getCartTotal()).replace('$', ''),
      currencyCode: 'USD'
    }
  };

  // Create button
  const button = paymentsClient.createButton({
    onClick: () => onGooglePaymentButtonClicked(paymentsClient, paymentDataRequest),
    allowedPaymentMethods: paymentDataRequest.allowedPaymentMethods,
    buttonType: 'plain',
    buttonColor: 'black',
    buttonLocale: 'en'
  });

  const googlePayButton = document.getElementById('google-pay-button');
  if (googlePayButton) {
    googlePayButton.appendChild(button);
  }
}

function onGooglePaymentButtonClicked(paymentsClient, paymentDataRequest) {
  if (cart.length === 0) {
    alert("❌ Your cart is empty");
    return;
  }

  paymentDataRequest.transactionInfo.totalPrice = (getCartTotal()).toFixed(2);

  paymentsClient.loadPaymentData(paymentDataRequest)
    .then(paymentData => processGooglePayPayment(paymentData))
    .catch(err => {
      console.error('Error loading payment data:', err);
      alert('Payment was cancelled or failed');
    });
}

function processGooglePayPayment(paymentData) {
  const paymentToken = paymentData.paymentMethodData.tokenizationData.token;

  const orderData = {
    items: cart,
    total: getCartTotal(),
    paymentMethod: 'google-pay',
    paymentToken: paymentToken,
    timestamp: new Date().toISOString()
  };

  console.log("Processing Google Pay payment:", orderData);

  // Simulate payment processing
  setTimeout(() => {
    alert(`✅ Google Pay payment successful! 🎉\n\nOrder Total: ${formatPrice(getCartTotal())}\n\nDownload links sent to your email!`);
    
    // Clear cart
    cart = [];
    saveToLocalStorage();
    renderCart();
    closeCart();
  }, 1500);
}

// ============================================
// PAYMENT FUNCTIONS
// ============================================

async function processPayment(paymentMethod) {
  if (cart.length === 0) {
    alert("❌ Your cart is empty");
    return;
  }

  isProcessingPayment = true;
  const btn = document.querySelector(`[data-checkout-${paymentMethod}]`);
  const originalText = btn.textContent;

  btn.disabled = true;
  btn.textContent = "Processing...";

  try {
    const orderData = {
      items: cart,
      total: getCartTotal(),
      paymentMethod: paymentMethod,
      timestamp: new Date().toISOString()
    };

    console.log("Processing payment:", orderData);

    // For demo - show success message
    // In production, send to backend:
    // const response = await fetch(`${PAYMENT_CONFIG.apiEndpoint}/create-payment-intent`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(orderData)
    // });

    // Show success
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert(`✅ Payment successful! 🎉\n\nOrder Total: ${formatPrice(getCartTotal())}\nPayment Method: ${paymentMethod}\n\nDownload links sent to your email!`);

    // Clear cart
    cart = [];
    saveToLocalStorage();
    renderCart();
    closeCart();

  } catch (error) {
    console.error("Payment error:", error);
    alert(`❌ Payment failed: ${error.message}`);
  } finally {
    isProcessingPayment = false;
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Publish book button
if (publishBookButton) {
  publishBookButton.addEventListener("click", showPublishModal);
}

// Modal controls
if (publishModal) {
  publishModal.addEventListener("click", (e) => {
    if (e.target === publishModal || e.target === publishBackdrop) {
      closePublishModal();
    }
  });
}

const closePublishButtons = document.querySelectorAll("[data-close-publish]");
closePublishButtons.forEach(btn => {
  btn.addEventListener("click", closePublishModal);
});

// Publish form
if (publishForm) {
  publishForm.addEventListener("submit", handlePublishSubmit);
}

// Add published books to cart
if (publishedGrid) {
  publishedGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-published-book]");
    if (!button) return;

    const bookId = button.dataset.addPublishedBook;
    const book = publishedBooks.find((item) => item.id === bookId);
    if (book) {
      // Check if user is developer for discount
      const isDeveloper = currentUser?.email === "developer@olimjonbooks.com";
      const discountedPrice = isDeveloper ? book.price * 0.9 : book.price;
      
      addToCart({ ...book, price: discountedPrice });
    }
  });
}

// Add to cart buttons
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-book]");
  if (!button) return;

  const book = books.find((item) => item.id === button.dataset.addBook);
  if (book) addToCart(book);
});

// Add bundle button
const bundleBtn = document.querySelector("[data-add-bundle]");
if (bundleBtn) {
  bundleBtn.addEventListener("click", () => {
    addToCart(bundle);
  });
}

// Cart open/close
document.querySelectorAll("[data-open-cart]").forEach((button) => {
  button.addEventListener("click", openCart);
});

document.querySelectorAll("[data-close-cart]").forEach((button) => {
  button.addEventListener("click", closeCart);
});

// Remove from cart
cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-book]");
  if (!button) return;
  removeFromCart(button.dataset.removeBook);
});

// Search
if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    searchTerm = event.target.value;
    renderBooks();
  });
}

// Filter
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((btn) => 
      btn.classList.toggle("active", btn === button)
    );
    renderBooks();
  });
});

// Payment buttons
const stripeBtn = document.querySelector("[data-checkout-stripe]");
const paypalBtn = document.querySelector("[data-checkout-paypal]");

if (stripeBtn) {
  stripeBtn.addEventListener("click", () => processPayment("stripe"));
}

if (paypalBtn) {
  paypalBtn.addEventListener("click", () => processPayment("paypal"));
}

// User profile
if (logoutButton) {
  logoutButton.addEventListener("click", handleLogout);
}

// Close cart on ESC
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closePublishModal();
  }
});

// ============================================
// INITIALIZATION
// ============================================

function init() {
  loadFromLocalStorage();
  updateUserUI();
  renderBooks();
  renderCart();
  renderPublishedBooks();
  
  // Initialize Google Login if available
  if (typeof google !== 'undefined') {
    initializeGoogleLogin();
  }
  
  // Initialize Google Pay if available
  if (typeof google !== 'undefined' && google.payments) {
    initializeGooglePay();
  }
  
  console.log("🚀 Bookshop loaded successfully!");
}

// Start the app
init();
