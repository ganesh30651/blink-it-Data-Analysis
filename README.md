# Product Management System

A modern, responsive product management system built with HTML, CSS, JavaScript, and Node.js. Features include real-time search filtering, AJAX data fetching, and dynamic DOM manipulation.

## Features

- 🔍 **Real-time Search**: Filter products by name, category, price, or description
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **AJAX Integration**: Fetch products from backend API without page reload
- 🏷️ **Sale Badges**: Visual indicators for products on sale
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 📊 **Dynamic Rendering**: Products are rendered dynamically with all required information
- 🔄 **Loading States**: Visual feedback during data fetching

## Product Information Displayed

- Product Name
- Price (formatted with currency)
- Category (with styled badges)
- Manufacturing Date (formatted)
- Description
- Sale Status (with "ON SALE" badge)

## File Structure

```
assignlab_S20230010085/
├── product.html          # Main HTML file
├── styles.css            # CSS styling
├── script.js             # JavaScript functionality
├── server.js             # Node.js backend server
├── package.json          # Node.js dependencies
└── README.md             # This file
```

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Backend Server**
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

3. **Access the Application**
   - Open your browser and go to: `http://localhost:3000`
   - Or directly access: `http://localhost:3000/product.html`

## Usage

### Basic Operation
1. Click the **"Fetch Products"** button to load products from the backend
2. Use the **search box** to filter products in real-time
3. Click **"Clear"** to reset the search and show all products

### Search Functionality
The search works across multiple fields:
- Product name
- Category
- Price
- Description

### API Endpoints

The backend provides several API endpoints:

- `GET /api/products` - Get all products
- `GET /api/products/search?q=term` - Search products
- `GET /api/products/sale` - Get products on sale
- `GET /api/products/category/:category` - Get products by category

## Technical Implementation

### Frontend (HTML/CSS/JavaScript)
- **HTML**: Semantic structure with search interface and results section
- **CSS**: Modern styling with CSS Grid, Flexbox, and responsive design
- **JavaScript**: 
  - AJAX calls using Fetch API
  - Real-time DOM manipulation
  - Event handling for search and buttons
  - Fallback to mock data if server is unavailable

### Backend (Node.js/Express)
- **Express.js**: Web server framework
- **CORS**: Cross-origin resource sharing enabled
- **Static Files**: Serves HTML, CSS, and JS files
- **API Routes**: RESTful endpoints for product data

### Key Features Implementation

#### AJAX Integration
```javascript
async function fetchProducts() {
    const response = await fetch('http://localhost:3000/api/products');
    const data = await response.json();
    // Process and render products
}
```

#### Real-time Search Filtering
```javascript
function filterProducts() {
    const searchTerm = searchBox.value.toLowerCase().trim();
    filteredProducts = allProducts.filter(product => {
        return product.name.toLowerCase().includes(searchTerm) ||
               product.category.toLowerCase().includes(searchTerm);
    });
    renderProducts();
}
```

#### Dynamic DOM Manipulation
```javascript
function createProductCard(product) {
    const saleClass = product.onSale ? 'on-sale' : '';
    return `
        <div class="product-card ${saleClass}">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <!-- More product details -->
        </div>
    `;
}
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Common Issues

1. **Server not starting**
   - Make sure Node.js is installed
   - Check if port 3000 is available
   - Run `npm install` to install dependencies

2. **Products not loading**
   - Check if the server is running on `http://localhost:3000`
   - Open browser developer tools to check for errors
   - The app will fall back to mock data if server is unavailable

3. **CORS errors**
   - The server includes CORS middleware
   - Make sure you're accessing via `http://localhost:3000`

### Development Mode

For development with auto-restart:
```bash
npm run dev
```

This requires `nodemon` to be installed globally or as a dev dependency.

## License

MIT License - feel free to use this project for educational purposes.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
