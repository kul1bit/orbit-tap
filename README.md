# 🛰️ Orbit Tap

A captivating space-themed timing game built with React. Test your reflexes as you tap when the satellite enters the green target zone orbiting around a beautiful planet.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.15-38B2AC?logo=tailwind-css&logoColor=white)

## ✨ Features

- 🎯 **Precision Timing Gameplay** - Tap when the satellite enters the green zone
- 🚀 **Progressive Difficulty** - Speed increases with each successful hit
- 🔥 **Combo System** - Build combos for higher scores and bonus points
- 🌌 **Beautiful Animations** - Smooth landing and flying away animations
- ⭐ **Dynamic Starfield** - Immersive space background with 100 stars
- 📱 **Telegram Web App Ready** - Optimized for Telegram Mini Apps with haptic feedback
- 🎨 **Modern UI** - Sleek design with Tailwind CSS and gradient effects

## 🎮 How to Play

1. **Start the Game** - Tap anywhere on the canvas to begin
2. **Watch the Orbit** - A satellite orbits around the central planet
3. **Find the Green Zone** - Look for the pulsing green arc on the orbit
4. **Time Your Tap** - Click when the satellite enters the green zone
5. **Build Combos** - Consecutive hits increase your combo multiplier
6. **Survive the Speed** - The game gets faster with each successful hit!

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/orbit-tap.git
cd orbit-tap
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Tech Stack

- **React 19.1.1** - Modern UI library
- **Vite 7.1.7** - Fast build tool and dev server
- **Tailwind CSS 4.1.15** - Utility-first CSS framework
- **Canvas API** - For smooth 2D animations and rendering

## 📁 Project Structure

```
orbit-tap/
├── src/
│   ├── App.jsx          # Main game component
│   ├── main.jsx         # Application entry point
│   ├── index.css        # Global styles
│   └── assets/          # Static assets
├── public/              # Public assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── package.json         # Dependencies and scripts
```

## 🎯 Game Mechanics

- **Scoring**: Base score of 10 points per hit, plus 5 points per combo level
- **Speed Progression**: Speed increases by 0.15x with each successful hit
- **Zone System**: Target zone randomly changes position after each successful hit
- **Animation States**: 
  - `orbiting` - Normal orbital motion
  - `landing` - Successful hit animation
  - `flying_away` - Miss animation

## 🎨 Customization

The game parameters can be easily adjusted in `App.jsx`:

- `planetRadius` - Size of the central planet
- `orbitRadius` - Distance of the satellite from the planet
- `satelliteSize` - Size of the satellite
- `zoneSize` - Size of the target zone (in radians)
- Speed increment and animation durations

## 📱 Telegram Integration

The game includes built-in support for Telegram Web Apps:

- Automatic expansion to full screen
- Haptic feedback on success/error
- Closing confirmation dialog

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with love using React and modern web technologies
- Inspired by classic timing-based arcade games

---

⭐ If you enjoyed this project, please consider giving it a star!

