# Youths Corner

A responsive multi-category storefront concept for **Youths Corner**, built with HTML, CSS, and vanilla JavaScript.

The site features a dark, neon-inspired theme and includes product browsing, category filters, search, sorting, a persistent shopping cart, and a mobile-friendly layout.

## Features

- Responsive homepage and shop pages
- Featured product display
- Category-based filtering
- Product name and description search
- Sort by featured status, price, or name
- Shopping cart with quantity controls
- Cart contents saved in browser local storage
- Mobile navigation menu
- Reduced-motion support
- Local product imagery

## Categories

- Disposable Vapes
- Pod Systems
- Pods and Cartridges
- Vape Liquids
- Accessories
- Condoms
- Dildos
- Protein Shakes

## Project Structure

```text
Youths Corner/
|-- index.html
|-- shop.html
|-- cart.js
|-- home.js
|-- shop.js
|-- products.js
|-- css/
|   `-- styles.css
`-- img/
```

## Getting Started

No build tools or package installation are required.

1. Open the project folder in VS Code.
2. Open `index.html` in a browser.
3. For the best experience, use the VS Code Live Server extension:
   - Right-click `index.html`
   - Select **Open with Live Server**

The shop can also be opened directly from the filesystem, although Live Server is recommended.

## How It Works

### Product Catalogue

Product data is stored in `products.js`. Each product includes an ID, name, category, price, color hue, featured status, image, and description.

To add a product, add a new object to the `PRODUCTS` array:

```javascript
{
  id: 43,
  name: "Example Product",
  category: "Accessories",
  price: 10,
  hue: 210,
  featured: false,
  image: "img/example.jpg",
  description: "A short product description."
}
```

### Category Filters

The category list is generated automatically from the product catalogue in `products.js`.

Category links use URL parameters, for example:

```text
shop.html?category=Condoms
```

### Shopping Cart

Cart behavior is handled by `cart.js`:

- Adds and removes products
- Updates quantities
- Calculates cart totals
- Saves the cart in `localStorage`
- Synchronizes cart state across the homepage and shop

The checkout button is currently a demonstration only. Payment processing, order placement, inventory management, and account systems are not included.

## Customization

Main theme values are at the top of `css/styles.css`.

```css
--bg
--surface
--accent
--accent-dark
--cyan
--pink
--border
```

Update `products.js` to change product names, prices, categories, descriptions, and featured items.

## Responsible Use

This project is a front-end demonstration and should not be presented as a verified retail service.

- Enforce legal age restrictions and age verification where required.
- Do not sell or market nicotine or regulated adult products to minors.
- Include accurate ingredient, dosage, safety, and product information.
- Use licensed product images and approved supplier data.
- Check local laws before offering vaping, sexual wellness, medication, supplement, or regulated products for sale.
- Connect to a secure commerce, payment, inventory, and identity-verification system before production use.

## Technology

- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- No external framework or build step

## Author

2526404183 - Steven Selasi Nimoh

## License

This project is available for educational and demonstration purposes.
