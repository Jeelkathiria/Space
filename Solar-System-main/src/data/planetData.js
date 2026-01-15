/**
 * Planet Data Configuration
 * Contains detailed information about each planet in the solar system
 */

export const PLANET_DATA = {
  sun: {
    name: "Sun",
    type: "Star",
    diameter: "1,391,000 km",
    mass: "1.989 × 10³⁰ kg",
    temperature: "5,500°C (surface)",
    composition: "Hydrogen (73%), Helium (25%)",
    description: "The Sun is the star at the center of our Solar System. It's a nearly perfect sphere of hot plasma that provides the light and heat necessary for life on Earth.",
    funFacts: [
      "The Sun contains 99.86% of the mass in the Solar System",
      "One million Earths could fit inside the Sun",
      "Light from the Sun takes 8 minutes to reach Earth"
    ],
    color: "#FDB813",
    cameraPosition: [0, 3, 8],
    focusDistance: 8
  },
  mercury: {
    name: "Mercury",
    type: "Terrestrial Planet",
    diameter: "4,879 km",
    mass: "3.285 × 10²³ kg",
    orbitalPeriod: "88 Earth days",
    rotationPeriod: "59 Earth days",
    distanceFromSun: "57.9 million km",
    moons: "0",
    temperature: "-173°C to 427°C",
    composition: "Iron core, rocky surface",
    description: "Mercury is the smallest planet in our solar system and the closest to the Sun. It has no atmosphere and experiences extreme temperature variations.",
    funFacts: [
      "Mercury has no moons or rings",
      "A year on Mercury takes just 88 Earth days",
      "Mercury has the most eccentric orbit of all planets"
    ],
    color: "#8C7853",
    cameraPosition: [3, 2, 6],
    focusDistance: 6
  },
  venus: {
    name: "Venus",
    type: "Terrestrial Planet",
    diameter: "12,104 km",
    mass: "4.867 × 10²⁴ kg",
    orbitalPeriod: "225 Earth days",
    rotationPeriod: "243 Earth days",
    distanceFromSun: "108.2 million km",
    moons: "0",
    temperature: "462°C (average)",
    atmosphere: "CO₂ (96.5%), Nitrogen (3.5%)",
    description: "Venus is the second planet from the Sun and Earth's closest planetary neighbor. It's known for its thick, toxic atmosphere and extreme surface temperatures.",
    funFacts: [
      "Venus rotates backwards compared to other planets",
      "A day on Venus is longer than its year",
      "Venus is the hottest planet in our solar system"
    ],
    color: "#FFC649",
    cameraPosition: [4, 2, 7],
    focusDistance: 7
  },
  earth: {
    name: "Earth",
    type: "Terrestrial Planet",
    diameter: "12,742 km",
    mass: "5.972 × 10²⁴ kg",
    orbitalPeriod: "365.25 days",
    rotationPeriod: "24 hours",
    distanceFromSun: "149.6 million km",
    moons: "1 (Moon)",
    temperature: "-88°C to 58°C",
    atmosphere: "Nitrogen (78%), Oxygen (21%)",
    description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 71% of Earth's surface is covered with water.",
    funFacts: [
      "Earth is the only planet not named after a god",
      "Earth's atmosphere protects us from meteoroids",
      "Earth has a powerful magnetic field"
    ],
    color: "#4A90E2",
    cameraPosition: [5, 2, 8],
    focusDistance: 8
  },
  mars: {
    name: "Mars",
    type: "Terrestrial Planet",
    diameter: "6,779 km",
    mass: "6.39 × 10²³ kg",
    orbitalPeriod: "687 Earth days",
    rotationPeriod: "24.6 hours",
    distanceFromSun: "227.9 million km",
    moons: "2 (Phobos, Deimos)",
    temperature: "-87°C to -5°C",
    atmosphere: "CO₂ (95%), Nitrogen (3%)",
    description: "Mars, known as the Red Planet, is the fourth planet from the Sun. It has the largest volcano in the solar system, Olympus Mons, and shows signs of ancient water flow.",
    funFacts: [
      "Mars has the tallest mountain in the solar system",
      "Mars has seasons like Earth",
      "A day on Mars is called a 'sol'"
    ],
    color: "#CD5C5C",
    cameraPosition: [6, 2, 9],
    focusDistance: 9
  },
  jupiter: {
    name: "Jupiter",
    type: "Gas Giant",
    diameter: "139,820 km",
    mass: "1.898 × 10²⁷ kg",
    orbitalPeriod: "11.9 Earth years",
    rotationPeriod: "9.9 hours",
    distanceFromSun: "778.5 million km",
    moons: "95 known moons",
    temperature: "-108°C (cloud tops)",
    composition: "Hydrogen (90%), Helium (10%)",
    description: "Jupiter is the largest planet in our solar system. It's a gas giant with a famous Great Red Spot - a giant storm that has raged for hundreds of years.",
    funFacts: [
      "Jupiter has the shortest day of all planets",
      "The Great Red Spot is larger than Earth",
      "Jupiter has faint rings made of dust"
    ],
    color: "#DAA520",
    cameraPosition: [10, 3, 15],
    focusDistance: 15
  },
  saturn: {
    name: "Saturn",
    type: "Gas Giant",
    diameter: "116,460 km",
    mass: "5.683 × 10²⁶ kg",
    orbitalPeriod: "29.5 Earth years",
    rotationPeriod: "10.7 hours",
    distanceFromSun: "1.43 billion km",
    moons: "146 known moons",
    temperature: "-138°C (cloud tops)",
    composition: "Hydrogen (96%), Helium (3%)",
    rings: "Made of ice and rock particles",
    description: "Saturn is the sixth planet from the Sun and famous for its spectacular ring system. It's the second-largest planet and could float in water due to its low density.",
    funFacts: [
      "Saturn's rings are made of billions of ice particles",
      "Saturn is the least dense planet - it would float in water",
      "Saturn has 146 confirmed moons, more than any other planet",
      "Titan, Saturn's largest moon, has a thick atmosphere",
      "The rings extend up to 282,000 km from the planet"
    ],
    color: "#F4E7C3",
    cameraPosition: [12, 3, 18],
    focusDistance: 18,
    highlight: true // Special attention for Saturn
  },
  uranus: {
    name: "Uranus",
    type: "Ice Giant",
    diameter: "50,724 km",
    mass: "8.681 × 10²⁵ kg",
    orbitalPeriod: "84 Earth years",
    rotationPeriod: "17.2 hours",
    distanceFromSun: "2.87 billion km",
    moons: "27 known moons",
    temperature: "-195°C",
    composition: "Hydrogen, Helium, Methane",
    description: "Uranus is the seventh planet from the Sun. It's unique because it rotates on its side, likely due to a collision billions of years ago.",
    funFacts: [
      "Uranus rotates on its side at 98 degrees",
      "Uranus was the first planet discovered with a telescope",
      "A year on Uranus equals 84 Earth years"
    ],
    color: "#4FD0E0",
    cameraPosition: [14, 3, 20],
    focusDistance: 20
  },
  neptune: {
    name: "Neptune",
    type: "Ice Giant",
    diameter: "49,244 km",
    mass: "1.024 × 10²⁶ kg",
    orbitalPeriod: "165 Earth years",
    rotationPeriod: "16.1 hours",
    distanceFromSun: "4.5 billion km",
    moons: "14 known moons",
    temperature: "-200°C",
    composition: "Hydrogen, Helium, Methane",
    description: "Neptune is the eighth and farthest planet from the Sun. It's known for its beautiful blue color caused by methane in its atmosphere and has the strongest winds in the solar system.",
    funFacts: [
      "Neptune has the fastest winds in the solar system",
      "Neptune takes 165 Earth years to orbit the Sun",
      "Neptune was discovered through mathematical predictions"
    ],
    color: "#4169E1",
    cameraPosition: [16, 3, 22],
    focusDistance: 22
  }
};

/**
 * Get planet data by name (case-insensitive)
 */
export const getPlanetData = (planetName) => {
  if (!planetName) return null;
  const key = planetName.toLowerCase();
  return PLANET_DATA[key] || null;
};

/**
 * Get all planet names
 */
export const getAllPlanetNames = () => {
  return Object.keys(PLANET_DATA);
};

/**
 * Check if a name matches a planet
 */
export const isPlanet = (name) => {
  if (!name) return false;
  return getAllPlanetNames().some(planet => 
    name.toLowerCase().includes(planet)
  );
};
