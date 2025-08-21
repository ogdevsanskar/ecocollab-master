# Spline 3D Earth Background Integration

## Overview
Your EcoChain project now features a stunning **Realistic Earth with Day and Night Cycle** 3D background powered by Spline.

## Features

### 🌍 **3D Earth Animation**
- **Realistic Earth Model**: High-quality 3D Earth with detailed textures
- **Day/Night Cycle**: Dynamic lighting that simulates real-world day and night transitions
- **Smooth Rotation**: Continuous Earth rotation for an immersive experience
- **Responsive Design**: Automatically scales to fit any screen size

### ⚙️ **Interactive Controls**
- **Toggle Button**: Globe icon in the navigation bar to show/hide the 3D background
- **Performance Optimized**: Lazy loading and efficient rendering
- **Non-intrusive**: Positioned behind all content with `z-index: -10`

## Implementation Details

### Components
1. **SplineEarthBackground** (`components/spline-earth-background.tsx`)
   - Main component that renders the Spline iframe
   - Supports fullscreen and contained modes
   - Responsive and accessible

2. **SplineProvider** (`components/spline-provider.tsx`)
   - React Context for managing Spline visibility state
   - Global toggle functionality

3. **SplineToggle** (`components/spline-toggle.tsx`)
   - Toggle button component for the navigation
   - Visual feedback with Globe/EyeOff icons

### CSS Styling
- Custom CSS classes in `globals.css`
- `.spline-earth-fullscreen`: Fixed positioning for background mode
- `.spline-earth-iframe`: Iframe styling with pointer-events disabled
- Backdrop blur effects for better text readability

### Integration Points
- **Layout**: Integrated in `app/layout.tsx` as a fullscreen background
- **Navigation**: Toggle button added to main navigation
- **Context**: SplineProvider wraps the entire application

## Usage

### Enable/Disable Background
Click the Globe icon in the navigation bar to toggle the 3D Earth background on/off.

### Performance Considerations
- The Spline background is loaded with `loading="lazy"` for better performance
- Iframe is positioned with `pointer-events: none` to avoid interfering with page interactions
- Context provider allows easy management of visibility state

## Customization

### Changing the Spline Scene
To use a different Spline scene, update the iframe `src` in `SplineEarthBackground`:
```tsx
src="https://my.spline.design/your-new-scene-url/"
```

### Styling Modifications
Adjust the CSS classes in `globals.css`:
- `.spline-earth-fullscreen`: Position and z-index
- `.spline-earth-iframe`: Border, opacity, and other visual properties

### Adding More Controls
You can extend the SplineProvider context to add:
- Animation speed controls
- Different scene modes
- Interactive features

## Technical Stack
- **Spline**: 3D design and animation platform
- **React Context**: State management for toggle functionality
- **CSS Custom Properties**: Styling and positioning
- **Next.js**: Server-side rendering compatibility

## Browser Support
- Modern browsers with iframe support
- WebGL-enabled browsers for optimal 3D performance
- Fallback to static background if 3D is not supported

## Performance Tips
- The background automatically pauses when not visible
- Use the toggle to disable during intensive operations
- Optimized for mobile and desktop viewing

Your EcoChain platform now has a beautiful, interactive 3D Earth background that enhances the climate action theme! 🌍✨
