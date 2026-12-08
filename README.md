# 🌸 BloomCart

A responsive e-commerce interface for a floral and gift boutique, built with plain HTML, CSS and JavaScript.

**Live demo:** https://snehalbalghare2906.github.io/bloomcart/

## Features

- **Sticky navigation bar** with a live search input and a shopping cart badge counter
- **Product cards** showing flower category, image, price (₹) and star ratings with review count
- **Category filters** for Roses, Tulips, Orchids, Sunflowers, Gift Boxes and Mixed bouquets
- **Cart drawer** that slides in from the right, with quantity controls, remove option, live total and a Place Order button
- **Toast notifications** when an item is added or an order is placed
- **Fully responsive** layout for desktop, tablet and mobile

## Tech Stack

| Technology | Used for |
|---|---|
| HTML5 | Page structure and semantic markup |
| CSS3 (Grid + Flexbox) | Responsive product grid, layout and transitions |
| JavaScript (ES6) | Rendering products, search, filters and cart logic |
| Google Fonts | Fraunces (headings) and Karla (body text) |

## Project Structure

```
bloomcart/
├── index.html   # Page layout: navbar, hero, product grid, cart drawer
├── style.css    # Styling, responsive breakpoints, cart drawer
└── script.js    # Product data, search, filters and cart logic
```

## How It Works

- Products are stored in a JavaScript array and rendered into the grid using DOM manipulation.
- Search and category filters work together, so the grid updates instantly as you type or switch categories.
- The cart is stored as an object of product names and quantities, and the badge, item list and total update every time it changes.
- Event delegation handles all Add to Cart and cart buttons with a single listener each.

## Accessibility

- Visible keyboard focus on inputs and buttons
- ARIA labels on the cart, ratings and quantity controls
- The cart closes with **Esc** or by clicking outside it
- Animations are turned off for users who prefer reduced motion

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/snehalbalghare2906/bloomcart.git
   ```
2. Open `index.html` in any browser. No installation or build step needed.

## Skills Practised

CSS Grid · Flexbox · Responsive Design · Product Cards · Navigation · UI Design · DOM Manipulation · Event Handling

## Author

**Snehal Balghare**
GitHub: [@snehalbalghare2906](https://github.com/snehalbalghare2906)
