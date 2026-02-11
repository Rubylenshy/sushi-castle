# SushiCastle - Premium Omakase Dining Website

A modern, responsive React + Vite web application for a premium sushi restaurant featuring dark/light mode support, interactive menu, shopping cart, and reservation system.

## Features

✨ **Dark/Light Mode**
- Automatic system preference detection
- Manual toggle with localStorage persistence
- Smooth transitions between themes

🍣 **Interactive Menu System**
- 9 premium sushi items with images and descriptions
- Category filtering (Nigiri, Sashimi, Rolls, Gunkan, Signature)
- Add to cart functionality with visual feedback
- Responsive grid layout

🛒 **Shopping Cart**
- Sliding drawer interface
- Quantity management (add/remove/update)
- Dynamic total calculation
- Checkout form with payment details
- Order confirmation screen

📅 **Reservation Management**
- Date/time/guest count selection
- Modal-based confirmation form
- Form validation
- Success confirmation

📱 **Fully Responsive Design**
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface

⚡ **Performance Optimized**
- Vite for fast development and production builds
- Tailwind CSS for efficient styling
- Lazy-loaded images

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Icons**: Iconify (@iconify/react)
- **Fonts**: Google Fonts (Manrope, Cormorant Garamond, Cinzel)

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx       # Main navigation bar
│   ├── Hero.jsx             # Hero section with CTA
│   ├── Menu.jsx             # Menu section with filtering
│   ├── MenuCard.jsx         # Individual menu item card
│   ├── CartItem.jsx         # Cart item component
│   ├── CartDrawer.jsx       # Cart drawer and checkout
│   ├── Experience.jsx       # Bento-style experience section
│   ├── Reservations.jsx     # Reservation system with modal
│   ├── Footer.jsx           # Footer with links
│   └── index.js             # Component exports
├── context/
│   ├── ThemeContext.jsx     # Dark/light mode management
│   └── CartContext.jsx      # Shopping cart state
├── data/
│   └── menu.js              # Menu items and categories
├── App.jsx                  # Main app component
├── main.jsx                 # React entry point
└── index.css                # Global styles + Tailwind imports
```

## Getting Started

### Prerequisites
- Node.js 16+ (recommended 18+)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173`

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## Configuration

### Tailwind CSS Customization

Edit `tailwind.config.js` to modify colors, fonts, and animations:
- Custom stone (950, 925) and gold colors
- Font families (Cinzel, Cormorant Garamond, Manrope)
- Custom animations (fade-in, slide-up)

### Theme System

The `ThemeContext` manages:
- System preference detection via `prefers-color-scheme` media query
- User manual toggle
- localStorage persistence with key `theme-mode`
- Auto-application of `dark` class to root HTML element

## Usage

### Dark Mode Toggle
The sun/moon icon in the header toggles between light and dark modes. The preference is automatically saved to browser storage.

### Menu Filtering
Click category buttons in the menu section to filter items. The "All" tab shows all 9 items.

### Adding Items to Cart
Click "Add to Cart" on any menu item. Button shows confirmation checkmark for 1 second.

### Cart Management
- Click cart icon in header to open drawer
- Adjust quantities with +/- buttons
- Click "Proceed to Checkout" to fill delivery and payment details
- Complete payment to see confirmation

### Making Reservations
- Use the form to select guests, date, and time
- Click "Find Table" to open confirmation modal
- Enter details and confirm booking

## Customization

### Menu Items
Edit `src/data/menu.js` to add/modify menu items:
```javascript
{
  id: 10,
  name: "Item Name",
  price: 45,
  category: "Category",
  description: "Description",
  image: "image-url"
}
```

### Colors & Design
- Colors: `tailwind.config.js`
- Global styles: `src/index.css`
- Component styles: Inline Tailwind classes

### Content
- Navigation links: Update `handleMenuClick()` in Navigation.jsx
- Footer information: Edit Footer.jsx
- Section content: Modify individual components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Images are lazy-loaded via cdn  
- Tailwind CSS is purged to only include used styles
- App uses React 18's automatic batching
- No unnecessary re-renders with Context API

## Deployment

### Vercel (Recommended)
```bash
npm run build
# Push to GitHub and connect to Vercel
```

### Netlify
```bash
npm run build
# Drag & drop `dist/` folder or connect GitHub
```

### Traditional Hosting
```bash
npm run build
# Upload `dist/` folder to your hosting provider
```

## Future Enhancements

- [ ] Backend API integration for menu/reservations
- [ ] Payment gateway integration (Stripe/Square)
- [ ] User authentication
- [ ] Order tracking
- [ ] Email notifications
- [ ] Admin dashboard

## License

© 2024 SushiCastle Inc. All rights reserved.

## Support

For issues or questions, please contact: info@sushicastle.com
