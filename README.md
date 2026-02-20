# Architecture Gallery

A stunning Angular-based architecture gallery website showcasing modern architectural projects with elegant design and smooth animations.

## Features

- 🎨 Modern, elegant UI design
- 📱 Fully responsive layout
- ✨ Smooth animations and transitions
- 🏗️ Architecture project showcase with categories
- 🖼️ Project detail pages with image galleries
- 🎯 Category filtering
- 📊 Statistics section
- 🔄 Standalone components (Angular 17+)

## Tech Stack

- **Angular 17** - Latest standalone components
- **TypeScript** - Type-safe development
- **SCSS** - Advanced styling
- **Angular Animations** - Smooth transitions
- **Angular Router** - Navigation

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── navbar/          # Navigation component
│   ├── pages/
│   │   ├── home/            # Home page with gallery
│   │   └── project-detail/  # Project detail page
│   ├── models/              # TypeScript interfaces
│   ├── services/            # Data services
│   └── app.component.ts     # Root component
├── assets/                  # Static assets
└── styles.scss             # Global styles
```

## Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Design Features

- **Hero Section**: Eye-catching hero with gradient overlay
- **Project Grid**: Responsive masonry-style layout
- **Hover Effects**: Smooth transforms and overlays
- **Category Filters**: Dynamic project filtering
- **Detail Views**: Comprehensive project information
- **Related Projects**: Smart project recommendations
- **Statistics**: Impressive metrics display

## Customization

### Adding New Projects

Edit `src/app/services/project.service.ts` to add new architecture projects to the gallery.

### Styling

Global styles are in `src/styles.scss`. Component-specific styles use SCSS modules.

### Color Scheme

Primary colors defined in CSS variables (`:root` in `styles.scss`):
- Primary: #1a1a1a
- Accent: #c9a961
- Secondary: #f5f5f5

## License

MIT License - feel free to use this project for your portfolio or learning!

## Credits

- Images from Unsplash (placeholder images)
- Fonts: Playfair Display & Inter (Google Fonts)
