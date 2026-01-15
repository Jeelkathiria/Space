# 🚀 Quick Start Guide - Solar System Explorer

## Installation & Setup

### Step 1: Install Dependencies
Open PowerShell (with execution policy enabled) or Command Prompt and run:

```bash
npm install
```

This will install all required packages:
- react & react-dom
- three
- @react-three/fiber
- @react-three/drei
- vite (dev server)

### Step 2: Start Development Server
```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

### Step 3: Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder.

---

## 🎮 How to Use

### Basic Navigation
1. **Rotate View**: Left-click and drag anywhere in the scene
2. **Zoom**: Use mouse scroll wheel or trackpad pinch
3. **Pan**: Right-click and drag to move the camera position

### Exploring Planets
1. **Hover**: Move your mouse over a planet to see it highlight with a glow effect
2. **Double-Click**: Double-click on any planet to:
   - Smoothly animate the camera to focus on that planet
   - Display a detailed information panel with:
     - Planet statistics (diameter, mass, orbital period, etc.)
     - Atmospheric composition
     - Temperature ranges
     - Number of moons
     - Fun facts about the planet
   
3. **Close Detail View**: Click outside the information panel or click "Back to Solar System" button

### Special Features

#### 🪐 Saturn - Featured Planet
Saturn has special attention in this project:
- Marked with a "Featured" badge
- Extensive information about its ring system
- Details about its 146 moons
- Unique characteristics highlighted

#### Visual Feedback
- Planets glow when hovered
- Cursor changes to pointer when over clickable planets
- Smooth camera animations (2 seconds)
- Header updates to show currently viewed planet

---

## 🛠️ Troubleshooting

### PowerShell Execution Policy Issue
If you get an error about running scripts:

**Option 1: Use Command Prompt instead**
```cmd
npm install
npm run dev
```

**Option 2: Allow PowerShell scripts (Admin required)**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Model Not Loading
- Ensure `solar_system_animation.glb` is in the `public/` folder
- Check browser console for errors (F12)
- Try clearing browser cache

### Performance Issues
- Close other browser tabs
- Reduce browser zoom level
- Try Chrome or Edge for best WebGL performance
- Check if hardware acceleration is enabled in browser settings

### Planet Not Clickable
- Make sure the planet names in the GLB model match the planet data
- Check that the model's mesh names include: sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune
- Look for console errors about raycasting

---

## 📋 Project Structure Overview

```
src/
├── components/
│   ├── SolarSystemScene.jsx  → Main 3D scene with planet click detection
│   ├── PlanetInfo.jsx         → Information panel that appears on planet select
│   ├── CameraController.jsx   → Orbit controls configuration
│   └── Loader.jsx             → Loading screen with progress
│
├── pages/
│   └── Home.jsx               → Main page, manages planet selection state
│
├── hooks/
│   └── useCameraAnimation.js  → Custom hooks for camera animation & raycasting
│
├── data/
│   └── planetData.js          → All planet information and statistics
│
├── App.jsx                    → Root component
└── main.jsx                   → React entry point
```

---

## 🎨 Customization Tips

### Adjust Camera Distance
Edit in `src/data/planetData.js`:
```javascript
cameraPosition: [12, 3, 18],  // x, y, z offset from planet
focusDistance: 18              // Distance for camera animation
```

### Change Animation Speed
Edit in `src/hooks/useCameraAnimation.js`:
```javascript
duration: 2000  // milliseconds (default: 2 seconds)
```

### Modify Planet Colors
Edit in `src/data/planetData.js`:
```javascript
color: "#F4E7C3"  // Hex color for planet highlight
```

### Add More Planet Data
Edit any planet entry in `src/data/planetData.js` and add new fields:
```javascript
saturn: {
  name: "Saturn",
  // Add your custom fields here
  customField: "Custom Value",
  // ...
}
```

Then display it in `PlanetInfo.jsx`.

---

## 🔧 Advanced Configuration

### Enable Auto-Rotation
Uncomment in `src/components/SolarSystemScene.jsx`:
```javascript
useFrame((state, delta) => {
  if (modelRef.current) {
    modelRef.current.rotation.y += delta * 0.01; // Uncomment this line
  }
});
```

### Adjust Lighting
Edit lighting components in `SolarSystemScene.jsx`:
```javascript
<ambientLight intensity={0.3} />          // Overall brightness
<directionalLight intensity={2} />        // Sun light strength
<pointLight intensity={1.5} />            // Sun glow
```

### Change Background Color
Edit in `src/pages/Home.jsx`:
```javascript
<color attach="background" args={['#000308']} />  // Dark blue-black
```

---

## 📦 Dependencies Explained

- **react** (18.2.0): UI framework
- **three** (0.160.0): 3D graphics library
- **@react-three/fiber** (8.15.0): React renderer for Three.js
- **@react-three/drei** (9.92.0): Useful helpers (OrbitControls, useGLTF, etc.)
- **vite** (5.0.8): Fast development server and build tool

---

## 🌟 Features Checklist

✅ Load and render GLB model
✅ Automatic animation playback
✅ Orbit controls (rotate, zoom, pan)
✅ Double-click planet selection
✅ Smooth camera focus animations
✅ Hover effects with planet highlighting
✅ Detailed information panels
✅ Responsive loading screen
✅ Saturn special attention
✅ Starfield background
✅ Realistic lighting
✅ Performance optimized

---

## 📞 Need Help?

Common issues:
1. **Black screen**: Check browser console for errors
2. **Model not visible**: Verify GLB file is in public/ folder
3. **Planets not clickable**: Check mesh names match planet data
4. **Slow performance**: Reduce number of stars or disable shadows

For more help, check:
- Three.js docs: https://threejs.org/docs/
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber/

---

**Enjoy exploring the Solar System! 🚀🌌**
