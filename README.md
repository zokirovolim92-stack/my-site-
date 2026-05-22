# 🏪 Online Bookshop - Complete Solution

Your complete, ready-to-use online e-book bookshop with payment integration!

## 📦 Files Included

### Frontend Files (Replace your old ones)
- **book-new.html** → Rename to `book.html`
- **styles-new.css** → Rename to `styles.css`
- **script-new.js** → Rename to `script.js`

### Backend File
- **backend.js** → Node.js payment server

### Configuration
- **package.json** → NPM dependencies
- **SETUP_GUIDE.md** → Detailed setup instructions

---

## 🚀 Quick Start (5 minutes)

### Step 1: Replace Files
```bash
# In your c:\Users\user\Desktop\book\ folder:

# Delete old files
del book.html
del styles.css
del script.js

# Rename new files
ren book-new.html book.html
ren styles-new.css styles.css
ren script-new.js script.js
```

### Step 2: Test Locally
```bash
# Open book.html in your browser
# Should see: Chapterly Books with 6 books
# Click "Add to cart" → Cart opens
# All functions work!
```

### Step 3: Setup Backend (For Real Payments)
```bash
# Install Node.js from nodejs.org
# Then run:

npm install express stripe dotenv cors

# Create .env file with:
STRIPE_SECRET_KEY=sk_test_YOUR_KEY
PAYPAL_ACCESS_TOKEN=YOUR_TOKEN
PORT=3000

# Start server:
node backend.js
```

---

## ✨ Features

✅ **Beautiful UI** - Modern, responsive design
✅ **Shopping Cart** - Add/remove books, persistent storage
✅ **Search & Filter** - Find books by title, author, category
✅ **6 Sample Books** - Ready to customize
✅ **Bundle Deal** - Special pricing
✅ **Stripe Payment** - Card payments
✅ **PayPal Payment** - PayPal integration
✅ **Mobile Friendly** - Works on all devices
✅ **Animations** - Smooth, professional interactions
✅ **LocalStorage** - Cart persists across sessions

---

## 📚 Product Catalog

Current books in the system:

1. **The Growth Playbook** - $14 (Business)
2. **Deep Focus Systems** - $12 (Wellness)
3. **Launch Weekend** - $16 (Business)
4. **The Creative Habit Kit** - $11 (Creativity)
5. **AI Workflows for Teams** - $18 (Tech)
6. **Calm Weekly Planning** - $9 (Wellness)
7. **Creator Business Bundle** - $49 (All 6 books)

---

## 🛠️ Customize Books

Edit `script.js` to add your books:

```javascript
const books = [
  {
    id: "my-book-id",
    title: "My Book Title",
    author: "Author Name",
    category: "Business",  // Business, Wellness, Tech, Creativity
    price: 19,
    cover: "📕",  // Any emoji or image
    description: "Book description here..."
  },
  // Add more books...
];
```

---

## 💳 Payment Methods

### Stripe Setup
1. Go to https://stripe.com
2. Create free account
3. Get **Publishable Key** (pk_test_...)
4. In `script.js`, update:
```javascript
const PAYMENT_CONFIG = {
  stripePublicKey: "pk_test_YOUR_KEY",
  // ...
};
```

### PayPal Setup
1. Go to https://paypal.com
2. Create Business account
3. Get **Client ID**
4. In `script.js`, update:
```javascript
const PAYMENT_CONFIG = {
  paypalClientId: "YOUR_CLIENT_ID",
  // ...
};
```

---

## 🧪 Test Payment Cards

### Stripe (Test Mode)
- Card: `4242 4242 4242 4242`
- Expiry: `12/25` (any future date)
- CVC: `123` (any 3 digits)
- Result: Success ✅

### PayPal (Sandbox)
- Use sandbox account at sandbox.paypal.com
- Test without real transactions

---

## 📂 File Structure

```
book/
├── book.html           ← Main website
├── styles.css          ← Styling
├── script.js           ← Frontend logic
├── backend.js          ← Payment server
├── package.json        ← Dependencies
├── assets/             ← Images folder
├── SETUP_GUIDE.md      ← Full setup docs
└── README.md           ← This file
```

---

## 🎨 Customization

### Change Colors
Edit `styles.css` CSS variables:
```css
:root {
  --teal: #1e6f68;    /* Primary color */
  --coral: #e56f51;   /* Accent color */
  --gold: #f0b74f;    /* Highlight */
  /* ... more colors */
}
```

### Change Branding
In `book.html`:
```html
<span>Your Bookstore Name</span>
```

### Add Your Logo
Replace the "C" in brand-mark with your logo image.

---

## 📊 How It Works

1. User browsees books catalog
2. Clicks "Add to cart" → Item added
3. Cart count updates (top right)
4. Clicks cart icon → Drawer opens
5. Reviews items & total price
6. Clicks "Pay with Stripe" or "Pay with PayPal"
7. Payment processed
8. Success message shown
9. Cart cleared
10. Email sent with download link (backend feature)

---

## 🔒 Security Notes

- ✅ All data encrypted with SSL
- ✅ Payment info never touches your server
- ✅ Card data goes directly to Stripe/PayPal
- ✅ Never store card numbers
- ✅ Use environment variables for secrets
- ✅ Enable Stripe webhooks for verification

---

## 📱 Responsive Design

Automatically adapts to:
- 💻 Desktop (1920px+)
- 🖥️ Tablet (768px - 1024px)
- 📱 Mobile (< 768px)

All features work perfectly on all devices.

---

## 🚀 Deployment

### Frontend (Vercel, Netlify)
```bash
git add .
git commit -m "Add bookshop"
git push
# Auto-deploys!
```

### Backend (Heroku, Railway, Render)
1. Connect GitHub repo
2. Add environment variables in dashboard
3. Deploy automatically

---

## 📞 Support

### Common Issues

**"Cart not saving?"**
- Check browser storage: DevTools → Application → LocalStorage
- Clear cache and reload

**"Payment not working?"**
- Verify Stripe/PayPal keys are correct
- Check browser console (F12) for errors
- Test with test cards above

**"Backend not running?"**
- Ensure Node.js is installed
- Check port 3000 isn't in use
- Run: `node backend.js`

---

## 📈 Next Steps

1. ✅ Replace HTML, CSS, JS files
2. ✅ Test locally in browser
3. ✅ Set up Stripe account
4. ✅ Set up PayPal account  
5. ✅ Update payment keys
6. ✅ Deploy backend
7. ✅ Deploy frontend
8. ✅ Go live!

---

## 💰 Earnings

- **Stripe Fee**: 2.9% + $0.30
- **PayPal Fee**: 2.9% + $0.30
- **Your Profit**: Total - Fees

Example: $20 book sale
- Stripe cost: $0.88
- You receive: $19.12

---

## 🎉 You're Ready!

Your bookshop is complete and ready to sell! Start with test payments, then go live with real transactions.

**Happy selling! 📚💰**

---

## 📚 Resources

- [Stripe Documentation](https://stripe.com/docs)
- [PayPal Developer](https://developer.paypal.com)
- [Express.js Guide](https://expressjs.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Made with ❤️ for your bookshop business**
