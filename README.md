# 🚀 Giglyte - Mini Gig Marketplace

A modern, responsive freelance marketplace built with React, TypeScript, and Tailwind CSS. Connect talented freelancers with clients seeking professional services across design, development, marketing, and more.

## ✨ Features

### 🎯 Core Functionality

- **Gig Listings**: Browse available freelance opportunities with detailed descriptions
- **Smart Search**: Find gigs by title, description, or category
- **Category Filtering**: Filter gigs by service category (Design, Development, Marketing, etc.)
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time API Integration**: Fetches live data from PHP backend

### 🎨 User Experience

- **Modern UI/UX**: Clean, intuitive interface with smooth animations
- **Mobile-First Design**: Touch-friendly mobile overlay for gig details
- **Interactive Elements**: Hover effects, smooth transitions, and visual feedback
- **Smart Navigation**: Collapsible sidebar with modern design elements

### 📱 Responsive Features

- **Desktop**: Two-panel layout with gig listings and detailed view
- **Mobile**: Single-panel layout with overlay for gig details
- **Tablet**: Adaptive layout that scales between mobile and desktop views

## 🛠️ Technology Stack

### Frontend

- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe development with strict type checking
- **Tailwind CSS v3**: Utility-first CSS framework with custom animations
- **Vite**: Fast build tool and development server

### Styling & UI

- **Custom CSS**: Tailwind utilities with custom component classes
- **Responsive Design**: Mobile-first approach with breakpoint optimization
- **Animations**: Smooth transitions and micro-interactions
- **Modern Icons**: SVG icons and emoji for visual appeal

### State Management

- **React Hooks**: useState, useEffect for local state management
- **Service Layer**: Dedicated service classes for API interactions
- **Type Safety**: Comprehensive TypeScript interfaces and types

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 16 or higher
- **npm**: Package manager (comes with Node.js)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/pasival14/giglyte
   cd mini-gig-marketplace
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📁 Project Structure

```
mini-gig-marketplace/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Dashboard.tsx  # Main dashboard component
│   │   ├── Sidebar.tsx    # Navigation sidebar
│   │   ├── TopBar.tsx     # Top navigation bar
│   │   ├── Filters.tsx    # Search and filter controls
│   │   └── GigCard.tsx    # Individual gig display card
│   ├── services/          # API service layer
│   │   └── gigService.ts  # Gig API integration
│   ├── types/             # TypeScript type definitions
│   │   └── gig.ts         # Gig and filter interfaces
│   ├── App.tsx            # Root application component
│   ├── index.css          # Global styles and Tailwind imports
│   └── main.tsx           # Application entry point
├── tailwind.config.js     # Tailwind CSS configuration
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🔌 API Integration

### Backend Endpoint

The application integrates with a PHP backend API:

```
https://api.giglyte.co/gigs.php
```

### API Response Format

```json
[
  {
    "id": 1,
    "title": "Logo Design",
    "description": "Creative logo design for your brand",
    "category": "Design",
    "price": 50
  }
]
```

### Service Methods

- `fetchGigs()`: Retrieve all available gigs
- `searchGigs(query)`: Search gigs by text query
- `getGigsByCategory(category)`: Filter gigs by category
- `searchGigsAdvanced(query, category)`: Combined search and category filtering

### Fallback Strategy

The application implements a robust fallback system:

1. **Primary**: Attempts API filtering for search and category operations
2. **Fallback**: Client-side filtering if API returns all gigs or fails
3. **Error Handling**: Graceful degradation with user-friendly error messages

## 🎨 Customization

### Tailwind Configuration

The project includes custom Tailwind utilities and animations:

```javascript
// Custom animations
'slide-in': 'slideIn 0.3s ease-out',
'slide-out': 'slideOut 0.3s ease-in',
'fade-in': 'fadeIn 0.2s ease-out'

// Custom utilities
.line-clamp-2: { overflow: 'hidden', display: '-webkit-box', ... }
.sticky-top: { position: 'sticky', top: '1.5rem' }
```

### Component Styling

- **Custom CSS Classes**: `.card`, `.btn-primary` for consistent styling
- **Responsive Breakpoints**: Optimized for `xl:` (1280px) and above
- **Color Scheme**: Blue-purple gradient theme with gray accents

## 📱 Responsive Design

### Breakpoint Strategy

- **Mobile**: `< 640px` - Single column, overlay details
- **Tablet**: `640px - 1279px` - Adaptive layout
- **Desktop**: `≥ 1280px` - Two-panel layout with sidebar

### Mobile Overlay

- **Full-screen overlay** for gig details on mobile devices
- **Back button** with clear navigation
- **Touch-optimized** interface elements
- **Smooth animations** for overlay transitions

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint (if configured)
```

### TypeScript Configuration

- **Strict Mode**: Enabled for type safety
- **Verbatim Module Syntax**: Required for clean imports
- **Modern ES Features**: Latest JavaScript/TypeScript features

### Code Quality

- **Functional Components**: Modern React patterns with hooks
- **Type Safety**: Comprehensive TypeScript interfaces
- **Component Composition**: Modular, reusable component architecture
- **Performance**: Optimized rendering with proper dependency arrays

## 🚀 Deployment

### Build Process

1. **Development**: `npm run dev` for local development
2. **Production Build**: `npm run build` creates optimized files
3. **Preview**: `npm run preview` to test production build locally

### Deployment Options

- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **CDN**: Cloudflare, AWS CloudFront
- **Traditional Hosting**: Apache, Nginx with static file serving

### Environment Variables

Currently, the API endpoint is hardcoded. For production, consider:

- **Environment Configuration**: `.env` files for different environments
- **API URL Management**: Configurable backend endpoints
- **Feature Flags**: Enable/disable features per environment

## 🤝 Contributing

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch
3. **Make** your changes
4. **Test** thoroughly
5. **Submit** a pull request

### Code Standards

- **TypeScript**: Strict type checking enabled
- **React**: Functional components with hooks
- **Styling**: Tailwind CSS with custom utilities
- **Formatting**: Consistent code style and structure

## 📋 TODO & Future Enhancements

### Planned Features

- [ ] User authentication and profiles
- [ ] Gig submission and management
- [ ] Real-time messaging system
- [ ] Payment integration
- [ ] Rating and review system
- [ ] Advanced search filters
- [ ] Gig categories management
- [ ] Admin dashboard

### Technical Improvements

- [ ] State management with Redux/Zustand
- [ ] Unit and integration tests
- [ ] Performance optimization
- [ ] PWA capabilities
- [ ] Internationalization (i18n)

## 🐛 Troubleshooting

### Common Issues

**API Connection Errors**

- Verify the API endpoint is accessible
- Check network connectivity
- Ensure CORS is properly configured

**Build Errors**

- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version compatibility
- Verify all dependencies are installed

**Styling Issues**

- Ensure Tailwind CSS is properly imported
- Check for CSS conflicts
- Verify responsive breakpoints

### Debug Mode

The application includes extensive console logging for debugging:

- API request/response logging
- Filter application details
- Client-side fallback triggers

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first approach
- **Vite** for the fast build tooling
- **TypeScript** for type safety

---

**Built with ❤️ using modern web technologies**

For support or questions, please open an issue in the repository.
