# 🛒 Shopforage E-Commerce

**Shopforage** is a modern, full-stack e-commerce storefront built with **React**, **Redux**, and **Vite**, deployed at the edge using **Cloudflare Workers / Pages**. It connects seamlessly to a **NestJS Microservices** backend to deliver real-time catalog browsing, persistent shopping carts, and a complete checkout workflow.

🔗 **Live Demo:** [shopforage-ecommerce.beingshaeel.workers.dev](https://shopforage-ecommerce.beingshaeel.workers.dev/)

---

## ✨ Implemented Features

- **Dynamic Product Catalog:** Real-time product fetching from the NestJS microservices API with category filtering, search, and detailed product views.
- **State Management & Cart Persistence:** Powered by **Redux**, ensuring user cart items, quantities, and session states persist smoothly across page reloads and navigation.
- **Client-Side Routing:** Multi-page Single Page Application (SPA) navigation handled via **React Router DOM** with dedicated rewrite rules (`vercel.json` / `wrangler.toml`) for seamless deep-linking.
- **End-to-End Checkout Workflow:** Structured cart review, shipping details collection, and order submission connected directly to backend order services.
- **Edge Deployment & Worker Proxy:** Configured with **Cloudflare Wrangler** (`worker/` & `wrangler.toml`) to serve static assets at the edge and securely route environment variables and API requests.

---

## 🧭 User Interaction Flow

1. **Discovery & Browsing**
   - Users land on the storefront and browse featured collections or filter products by category.
   - Selecting any product opens a detailed view displaying pricing, descriptions, availability, and specifications.

2. **Cart Management**
   - Users can add items to their cart from either the catalog grid or the product detail page.
   - Inside the cart drawer/page, users can increment/decrement item quantities, remove products, and view real-time subtotal calculations. Cart state is persisted automatically so users do not lose their selections if they refresh or leave the page.

3. **Checkout & Order Placement**
   - Proceeding to checkout guides the user through entering their shipping and contact information.
   - Upon reviewing the order summary, submitting the form dispatches the order payload to the **NestJS Microservices** backend for processing and confirmation.

4. **Order Tracking & Account Updates**
   - Once placed, users receive immediate order confirmation and can track fulfillment and shipment status updates synced from the backend services.

---

## 🛠️ Tech Stack

- **Frontend:** React, React Router DOM, React Redux, Vite, JavaScript (ES6+), CSS3
- **Edge & Deployment:** Cloudflare Workers (`wrangler`), Cloudflare Pages, Vercel SPA configuration
- **Backend Integration:** NestJS Microservices REST API

---

## 📂 Project Structure

```text
Shopforage-Ecommerce/
├── public/           # Static assets and icons
├── src/              # React components, pages, Redux store, and API services
├── worker/           # Cloudflare Worker entry scripts and request handlers
├── index.html        # Main HTML entry point
├── vite.config.js    # Vite bundler configuration
├── wrangler.toml     # Cloudflare Workers environment & deployment config
└── vercel.json       # SPA routing rewrites for Vercel deployment
