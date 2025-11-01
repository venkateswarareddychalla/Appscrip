# Product Listing Page (PLP) Application

A modern, responsive e-commerce product listing page built with React and Vite. Features a clean design with advanced filtering, search, and sorting capabilities.

## Features

### 🏠 Header
- Responsive navigation with logo and menu items (SHOP, SKILLS, STORIES, ABOUT, CONTACT US)
- Icon buttons for Search, Wishlist, Cart, and Account
- Language dropdown selector
- Mobile hamburger menu that toggles navigation on small screens
- Hamburger menu appears only on extra small (xs) and small (sm) screens (max-width: 767px)

### 🔍 Product Discovery
- "DISCOVER OUR PRODUCTS" section with descriptive text
- Search functionality to find products by name
- Advanced filtering sidebar with accordion-style categories:
  - IDEAL FOR (Men, Women, Kids, Unisex)
  - OCCASION (Casual, Formal, Party, Everyday)
  - WORK (Office, Travel, School, Gym)
  - FABRIC (Cotton, Polyester, Leather, Canvas)
  - SEGMENT (Premium, Standard, Budget, Luxury)
  - SUITABLE FOR (Work, Casual, Travel, Sports)
  - RAW MATERIALS (Organic, Recycled, Synthetic, Natural)
  - PATTERN (Solid, Striped, Printed, Patterned)
  - CUSTOMIZABLE checkbox option
- Price range slider for filtering by price
- Sort options: Recommended, Price (Low to High), Price (High to Low), Newest

### 📱 Responsive Design
- **Desktop (lg+)**: Full layout with sidebar visible
- **Medium (md)**: Sidebar hidden by default, hamburger menu not visible
- **Small (sm)**: Sidebar hidden, hamburger menu visible for navigation toggle
- **Extra Small (xs)**: Compact header, navigation menu toggles via hamburger, icon buttons and language dropdown hidden

### 🛒 Product Grid
- Responsive grid layout (3 columns with filters, 4 columns without)
- Product cards with images, names, and pricing information
- Wishlist functionality with heart icons
- Pagination with numbered pages and Next button

### 📧 Footer
- Newsletter subscription section
- Contact information and currency selector
- Links organized in columns (mettà muse, Quick Links)
- Social media links
- Payment method icons
- Mobile-optimized collapsible sections

## Technical Stack

- **Frontend**: React 18 with Vite
- **Styling**: CSS with responsive design
- **Icons**: Unicode emojis for buttons
- **State Management**: React hooks (useState)
- **Build Tool**: Vite for fast development and building

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── DiscoverSection.jsx # Hero section
│   │   ├── Sidebar.jsx         # Filter sidebar
│   │   ├── ProductGrid.jsx     # Product display and controls
│   │   ├── ProductCard.jsx     # Individual product component
│   │   └── Footer.jsx          # Site footer
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Global styles and responsive design
│   ├── main.jsx                # Application entry point
│   └── index.css               # Base styles
├── public/
│   └── vite.svg
├── package.json
├── vite.config.js
└── README.md
```

## Responsive Breakpoints

- **xs**: max-width: 480px (mobile)
- **sm**: max-width: 767px (small tablets)
- **md**: max-width: 768px to 1024px (tablets)
- **lg**: min-width: 1025px (desktop)

## Key Responsive Features

- Header navigation collapses to hamburger menu on xs/sm screens
- Sidebar filters hide/show based on screen size
- Product grid adjusts columns (3 with filters, 4 without)
- Footer sections collapse on mobile with accordion functionality
- Icon buttons and language dropdown hidden on xs screens

## Development

This project uses Vite for fast development with Hot Module Replacement (HMR). ESLint is configured for code quality.

For production builds:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```
