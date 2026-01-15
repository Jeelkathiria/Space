/**
 * Saturn Components Loader
 * Dynamically imports Saturn components from the Saturn viewer
 */

// Try to dynamically import components
let SaturnHeroEmbed = null;
let SaturnTransition = null;
let SaturnScene = null;
let SaturnInfoPanel = null;

try {
  // These will be resolved through vite's module resolution
  import('./saturn/SaturnHeroEmbed').then(m => { SaturnHeroEmbed = m.default; });
  import('./saturn/SaturnTransition').then(m => { SaturnTransition = m.default; });
  import('./saturn/SaturnScene').then(m => { SaturnScene = m.default; });
  import('./saturn/SaturnInfoPanel').then(m => { SaturnInfoPanel = m.default; });
} catch (e) {
  console.warn('Saturn components could not be loaded:', e);
}

export { SaturnHeroEmbed, SaturnTransition, SaturnScene, SaturnInfoPanel };
