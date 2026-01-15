# Solar System Explorer 🌌

A modern 3D parallax website inspired by NASA's Eyes on the Solar System, built with React, Three.js, and @react-three/fiber.

## 🚀 Features

- ✨ Interactive 3D Solar System model
- 🎮 Intuitive orbit controls (rotate, zoom, pan)
- 🏷️ **Planet name labels displayed on 3D models**
- 🪐 **Double-click planets to focus and view detailed information**
- ↩️ **Back button to return to overview from focused planet**
- 📊 Comprehensive planet data including statistics and fun facts
- 🎬 Smooth animations from embedded GLB model
- 📹 Animated camera transitions when focusing on planets
- 🖱️ Hover effects on planets with visual feedback
- 🌟 Realistic space environment with dynamic lighting
- ⭐ **Special attention to Saturn with featured badge**
- 📱 Responsive design
- ⚡ Optimized performance with code splitting
- 🎨 Modern UI with glassmorphism effects

## 🛠️ Tech Stack

- **React** 18.2.0
- **Three.js** 0.160.0
- **@react-three/fiber** 8.15.0
- **@react-three/drei** 9.92.0
- **Vite** 5.0.8

## 📁 Project Structure

```
Solar System/
├── public/
│   └── solar_system_animation.glb   ← 3D model
├── src/
│   ├── components/
│   │   ├── SolarSystemScene.jsx     ← Main 3D scene with interactions
│   │   ├── PlanetInfo.jsx           ← Planet detail panel
│   │   ├── PlanetLabel.jsx          ← Planet name labels in 3D space
│   │   ├── Loader.jsx               ← Loading screen
│   │   └── CameraController.jsx     ← Camera controls
│   ├── pages/
│   │   └── Home.jsx                 ← Main page with state management
│   ├── hooks/
│   │   └── useCameraAnimation.js    ← Camera animation utilities
│   ├── data/
│   │   └── planetData.js            ← Planet information database
│   ├── App.jsx                      ← Root component
│   ├── App.css                      ← App styles
│   ├── main.jsx                     ← Entry point
│   └── index.css                    ← Global styles
├── index.html
├── vite.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0

### Installation

1. Clone or navigate to the project directory:
```bash
cd "Solar System"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎮 Controls

- **Left Click + Drag**: Rotate camera around the solar system
- **Scroll Wheel**: Zoom in/out
- **Right Click + Drag**: Pan camera position
- **Double-Click on Planet**: Focus camera on planet and display detailed information
- **Hover over Planet**: Highlight planet with glow effect
- **Back Button**: Return to solar system overview from focused planet view

## 🔧 Configuration

### Camera Settings
Edit in `Home.jsx`:
```javascript
camera={{
  position: [0, 5, 15],  // Initial camera position
  fov: 60,               // Field of view
}}
```

### Model Settings
Edit in `SolarSystemScene.jsx`:
```javascript
<primitive 
  object={scene} 
  scale={1}              // Model scale
  position={[0, 0, 0]}   // Model position
/>
```

### Lighting
Customize lighting in the `Lighting` component within `SolarSystemScene.jsx`.

## 🌟 Features Implemented

- [x] Add click interaction for individual planets
- [x] Implement detailed planet information views
- [x] Create information panels for each planet
- [x] Add planet selection with double-click
- [x] Smooth camera animations for planet focus
- [x] Hover effects for planet highlighting
- [x] Planet name labels in 3D space
- [x] Back button to return to overview
- [x] **Saturn featured with special attention**

## 🚀 Future Enhancements

- [ ] Add scroll-based camera animations
- [ ] Implement planet orbit trails
- [ ] Add sound effects and ambient music
- [ ] Add VR/AR support
- [ ] Create planet comparison tool
- [ ] Add time controls for orbital simulation

## 📝 License

MIT

## 🙏 Credits

Inspired by [NASA Eyes on the Solar System](https://eyes.nasa.gov/apps/solar-system/)

---

Built with ❤️ using React and Three.js
