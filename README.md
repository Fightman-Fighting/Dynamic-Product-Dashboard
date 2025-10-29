# Dynamic Product Dashboard

A responsive single-page React application for browsing and purchasing professional development and coaching services.

## Features

- **3-Column Responsive Layout**: Clean design that works perfectly on desktop and mobile
- **Product Filtering**: Filter products by category (Coaching, Workshops, Programs, Training)
- **Shopping Cart**: Add/remove items with quantity controls
- **Automatic Discounts**: 10% discount automatically applied for orders under $500
- **Modern UI**: Beautiful design inspired by eCoach VMS with gradient backgrounds and smooth animations

## Technical Implementation

- **React Hooks**: Uses `useState` and `useEffect` for state management
- **Functional Components**: No class components, pure functional approach
- **Pure CSS**: Custom styling with no external UI libraries
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Static Data**: Products loaded from `products.json`

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── FilterPanel.js          # Left panel with category filters
│   ├── FilterPanel.css
│   ├── ProductGrid.js          # Middle panel with product cards
│   ├── ProductGrid.css
│   ├── CartSummary.js          # Right panel with cart and checkout
│   └── CartSummary.css
├── App.js                      # Main application component
├── App.css                     # Global styles and layout
├── index.js                    # Application entry point
├── index.css                   # Base styles and fonts
└── products.json               # Static product data
```

## Business Logic

- **Cart Management**: Add products, update quantities, remove items
- **Discount System**: Automatic 10% discount for orders under $500
- **Price Calculation**: Real-time subtotal, discount, and total calculation
- **Category Filtering**: Filter products by service category

## Design Features

- **Gradient Backgrounds**: Modern gradient design inspired by eCoach VMS
- **Card-based Layout**: Clean product cards with hover effects
- **Sticky Sidebars**: Filter and cart panels stick to viewport on desktop
- **Smooth Animations**: Hover effects and transitions throughout
- **Mobile Responsive**: Optimized for all screen sizes

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
