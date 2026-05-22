# Online Bookshop Setup Guide

## 🚀 Quick Start

Your bookshop is now ready with full e-commerce functionality!

### Features Included:
✅ Product catalog with 6 books + bundle
✅ Shopping cart with persistent storage (LocalStorage)
✅ Stripe payment integration
✅ PayPal payment integration
✅ Search & filter functionality
✅ Responsive design
✅ Beautiful UI animations

---

## 💳 Payment Setup

### 1. Stripe Integration

#### Get Stripe Keys:
1. Go to https://dashboard.stripe.com
2. Create an account or sign in
3. Get your **Publishable Key** (pk_test_...)
4. Get your **Secret Key** (sk_test_...)

#### Update Frontend:
In `script.js`, replace:
```javascript
const PAYMENT_CONFIG = {
  stripePublicKey: "pk_test_YOUR_STRIPE_PUBLIC_KEY",  // ← Add your Publishable Key
  paypalClientId: "YOUR_PAYPAL_CLIENT_ID",
  apiEndpoint: "/api"
};
```

#### Update Backend (backend.js):
Create `.env` file:
```
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET
PAYPAL_ACCESS_TOKEN=YOUR_PAYPAL_TOKEN
PORT=3000
```

### 2. PayPal Integration

#### Get PayPal Keys:
1. Go to https://www.paypal.com/signin
2. Create Business account
3. Go to Apps & Credentials
4. Get **Client ID**

#### Update Frontend:
```javascript
const PAYMENT_CONFIG = {
  stripePublicKey: "pk_test_YOUR_STRIPE_PUBLIC_KEY",
  paypalClientId: "YOUR_PAYPAL_CLIENT_ID",  // ← Add your Client ID
  apiEndpoint: "/api"
};
```

---

## 🔧 Backend Setup

### Prerequisites:
- Node.js (v14+)
- npm

### Installation:

```bash
# 1. Install dependencies
npm install express stripe dotenv cors

# 2. Create .env file in project root
echo "STRIPE_SECRET_KEY=sk_test_..." > .env
echo "STRIPE_WEBHOOK_SECRET=whsec_..." >> .env
echo "PAYPAL_ACCESS_TOKEN=..." >> .env
echo "PORT=3000" >> .env

# 3. Start backend
node backend.js
```

### Verify Backend:
```bash
curl http://localhost:3000/health
# Should return: "Backend running"
```

---

## 📁 Project Structure

```
book/
├── book.html           # Main HTML with cart UI
├── styles.css          # All styling & animations
├── script.js           # Frontend (cart, payment buttons)
├── backend.js          # Backend (payment processing)
├── .env               # Payment API keys (keep secret!)
├── assets/            # Book cover images
└── package.json       # Node dependencies
```

---

## 🛒 How It Works

1. **User browses** books → Clicks "Add to cart"
2. **Items saved** to browser's LocalStorage
3. **User opens** cart drawer
4. **User chooses** payment method:
   - **Stripe**: Card payments (test card: 4242 4242 4242 4242)
   - **PayPal**: PayPal account login
5. **Payment sent** to backend
6. **Backend processes** with payment provider
7. **Success email** sent with download link

---

## 🧪 Testing Payments

### Stripe Test Mode:
- Test Card: `4242 4242 4242 4242`
- Expiry: Any future date (e.g., 12/25)
- CVC: Any 3 digits (e.g., 123)

### PayPal Sandbox:
- Use sandbox account credentials
- Go to https://www.sandbox.paypal.com
- Test transactions before going live

---

## 📝 Adding New Books

Edit `script.js` and add to `books` array:

```javascript
{
  id: "my-book",
  title: "My Book Title",
  author: "Author Name",
  category: "Business",  // Business, Wellness, Tech, Creativity
  price: 19,
  cover: "assets/my-cover.svg",
  description: "Book description here..."
}
```

---

## 🔐 Security Checklist

- [ ] Never commit `.env` file with real keys
- [ ] Use HTTPS in production
- [ ] Enable Stripe webhook signatures
- [ ] Validate all payments on backend
- [ ] Store order data securely
- [ ] Use environment variables for sensitive data
- [ ] Implement CORS properly for production
- [ ] Set up SSL certificate

---

## 🌐 Deployment

### Frontend (on Vercel/Netlify):
```bash
# Push to Git
git add .
git commit -m "Add bookshop"
git push
```

### Backend (on Heroku/Railway/Render):

**Heroku Example:**
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create my-bookshop-api

# Add environment variables
heroku config:set STRIPE_SECRET_KEY=sk_test_...

# Deploy
git push heroku main
```

**Railway Example:**
```bash
# Go to railway.app
# Connect GitHub repo
# Add .env variables in UI
# Deploy automatically
```

---

## 📧 Email Notifications

After payment, send confirmation with download link:

```javascript
// Example: Send email after successful payment
fetch('/api/send-download-link', {
  method: 'POST',
  body: JSON.stringify({
    email: customerEmail,
    orderId: paymentIntentId,
    books: items
  })
});
```

Use services like:
- SendGrid (free tier available)
- Mailgun
- AWS SES
- Postmark

---

## 📊 Analytics

Track purchases in your backend:

```javascript
// Log purchase
console.log({
  orderId: paymentIntent.id,
  amount: total,
  items: items.length,
  method: paymentMethod,
  timestamp: new Date()
});

// Connect to analytics:
// - Google Analytics
// - Mixpanel
// - Amplitude
```

---

## ❓ Troubleshooting

### "Payment failed" error:
- Check API keys in `.env`
- Verify backend is running
- Check browser console for errors
- Ensure Stripe account is activated

### Cart not saving:
- Check browser's LocalStorage (DevTools → Application)
- Clear cache and reload

### Webhook not receiving:
- Install ngrok for local testing: `ngrok http 3000`
- Add webhook URL to Stripe dashboard

---

## 📚 Resources

- **Stripe Docs**: https://stripe.com/docs
- **PayPal Docs**: https://developer.paypal.com
- **Express.js**: https://expressjs.com
- **MDN Web Docs**: https://developer.mozilla.org

---

## 💰 Transaction Fees

- **Stripe**: 2.9% + $0.30 per transaction
- **PayPal**: 2.9% + $0.30 per transaction
- **Custom**: Implement your own payment flow

---

## 🎉 You're All Set!

Your online bookshop is ready to accept payments. Start with Stripe in test mode, then switch to live mode once you're comfortable.

**Next Steps:**
1. Set up payment credentials
2. Test with test cards
3. Deploy backend
4. Go live!

For support, check payment provider docs or contact their support teams.
