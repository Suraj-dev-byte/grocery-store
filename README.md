# 🛒 Grocery Store — OwnMart

A modern and responsive grocery shopping website built using **HTML, Tailwind CSS, and JavaScript**.

## 🌐 Live Link

[Visit OwnMart](https://grocery-store-ownmart.netlify.app/)

## ✨ Features

### 🛍️ Product Browsing

- 📱 Fully responsive design
- 🎨 Modern grocery store UI
- 🛍️ Dynamic product sections
- 📦 Product data integration using API
- 🎠 Product carousel
- 📄 Dynamic product details page
- ⚡ Loading and error states
- 🔄 Retry handling for failed data loading
- 🔗 Product detail navigation

### 🔍 Search, Filtering and Sorting

- 🔍 Product search functionality
- 🎯 Product filtering based on search query
- 🏷️ Category-based product filtering
- 🧾 Dedicated search results page
- 💰 Price Low to High sorting
- 💰 Price High to Low sorting
- ⭐ Rating-based sorting
- 🔤 A–Z alphabetical product sorting
- 🔄 Search, filtering and sorting synchronization
- 🚫 Duplicate product rendering prevention
- 🕒 Recently viewed products

### 🛒 Cart Management

- 🛒 Add to Cart
- 💾 LocalStorage cart persistence
- ➕➖ Cart quantity controls
- 🗑️ Remove items from cart
- 💰 Cart total and savings calculation
- 🚫 Duplicate cart-item prevention
- 🔄 Cart count synchronization across pages
- 🛒 Add to Cart from product details page
- ➕➖ Product quantity controls on product details page
- ⚠️ Maximum quantity limit handling
- 🛍️ Empty cart state
- 🧹 Cart clearing after successful order placement

### ❤️ Wishlist

- ❤️ Add and remove products from wishlist
- 💾 Wishlist persistence using LocalStorage
- ❤️ Persistent wishlist heart state across page reloads
- 🔄 Wishlist heart synchronization on browser back navigation
- 🚫 Empty wishlist state

### 📦 Order Management

- 📦 Order placement
- ✅ Order confirmation
- 🆔 Unique order ID generation
- 💾 Multiple orders saved in LocalStorage
- 📋 Order history with multiple orders listing
- 🔗 Order-specific details page using URL query parameters
- 🛍️ Display products belonging to the selected order
- 🔢 Order-specific product quantities
- 💵 Order total price calculation
- 📅 Order placement date and time
- 🕒 Date formatting for order history and details

### 🚚 Delivery Progress

- 🕒 Time-based delivery progress simulation
- 📊 Dynamic delivery progress indicator
- ✅ Automatic delivery status update when the timer completes

## 🧰 Tech Stack

- HTML5
- Tailwind CSS
- JavaScript
- REST API / Product Data
- LocalStorage
- Font Awesome

## 📊 Current Progress

### 🟢 Completed

- Responsive UI and Netlify deployment
- Product data integration and dynamic product sections
- Product carousel and product details page
- Loading, error and retry handling
- Search functionality and dedicated search results page
- Category-based product filtering
- Price Low to High and Price High to Low sorting
- Rating-based product sorting
- A–Z alphabetical product sorting
- Search, filtering and sorting synchronization
- Duplicate rendering issue fixes
- Recently viewed products
- Cart management and LocalStorage persistence
- Cart quantity controls and remove functionality
- Cart total and savings calculation
- Order placement and confirmation flow
- Unique order ID generation
- Multiple orders management using LocalStorage
- Order history and order-specific details page
- URL query parameter handling for order selection
- Order-specific products and quantities
- Order total price calculation
- Order placement date and time
- Order date formatting
- Product details page cart functionality
- Maximum quantity limit handling
- Empty cart state
- Cart clearing after successful order placement
- Cart count synchronization across pages
- Wishlist functionality and LocalStorage persistence
- Wishlist add, remove and empty states
- Wishlist heart synchronization across browser navigation
- Delivery progress simulation and automatic delivery status update
- Search, filtering and sorting integration testing (30 QA scenarios passed)

### 🟡 Remaining Improvements

## 🚀 Next Steps

### 🛍️ Product Features

- [ ] Price filtering
- [ ] Rating filtering
- [ ] Discount filtering
- [ ] Clear filters functionality
- [ ] Related products
- [ ] Stock management

### 💰 Pricing and Delivery

- [ ] Coupon and discount system
- [ ] Delivery charge logic
- [ ] Free delivery logic
- [ ] Estimated delivery calculation
- [ ] Delivery address
- [ ] Improved delivery tracking and status flow

### 📦 Order Management Improvements

- [ ] Order snapshot for preserving product details at purchase time
- [ ] Duplicate order prevention
- [ ] Page reload handling after order placement
- [ ] Empty order history state
- [ ] Invalid LocalStorage data handling
- [ ] Prevent order placement with an empty cart
- [ ] Double-click order prevention
- [ ] Total items calculation across all orders
- [ ] Total spending calculation across all orders

### 🐛 Bug Fixes and Verification

- [ ] Fix cart total calculation when increasing product quantity
- [ ] Verify cart subtotal and grand total calculations
- [ ] Verify order totals and quantity calculations

### 🎨 UI and Code Quality

- [ ] Toast / notification system improvements
- [ ] Final responsive testing
- [ ] Code cleanup and refactoring

## 📌 Project Status

🚧 **Currently in Development**

OwnMart is an ongoing frontend e-commerce project built using HTML, Tailwind CSS, and JavaScript.

Core functionality including product browsing, search, category filtering, product sorting, cart management, wishlist, recently viewed products, order placement, order history, order-specific details, LocalStorage persistence, and delivery progress simulation has been implemented.

The next phase focuses on advanced product filtering, pricing and delivery logic, order management improvements, bug fixes, responsive testing, and code quality.
