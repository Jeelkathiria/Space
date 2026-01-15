/**
 * Saturn Data Source
 * 
 * Centralized data for Saturn storytelling.
 * Used by SaturnInfoPanel for scroll-based reveals.
 */
export const SATURN_DATA = {
  overview: {
    type: "Gas Giant",
    diameter: "116,460 km",
    distance: "1.43 billion km",
    day: "10.7 hours",
    year: "29.5 Earth years"
  },
  
  rings: {
    composition: "Ice and rock particles",
    width: "280,000 km",
    thickness: "≈10 meters"
  },
  
  atmosphere: {
    main: "Hydrogen (96%), Helium (3%)",
    windSpeed: "Up to 1,800 km/h",
    temperature: "-178°C at cloud tops"
  },
  
  moons: [
    {
      name: "Titan",
      description: "Larger than Mercury, has thick atmosphere"
    },
    {
      name: "Enceladus",
      description: "Icy moon with subsurface ocean"
    },
    {
      name: "Rhea",
      description: "Saturn's second-largest moon"
    },
    {
      name: "Dione",
      description: "Heavily cratered with wispy terrain"
    }
  ]
};
