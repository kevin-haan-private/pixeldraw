# PixelDraw

A drawing and guessing game for iOS and Android built with React Native and Expo.

## About

PixelDraw is a multiplayer game where one player draws a word on a pixel grid while the other player tries to guess it. Players switch roles after each round.

## Game Flow

1. **Setup**: Players enter their names and choose game settings
2. **Drawing**: One player receives a word and draws it on a 20x20 pixel grid
3. **Guessing**: The other player watches the drawing in real-time and tries to guess the word
4. **Switch**: Players switch roles after each round
5. **End**: After 5 rounds, the game ends with a score summary

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- pnpm (recommended) or npm
- Expo CLI: `pnpm add -g @expo/cli`
- Expo Go app on your smartphone

### Installation

```bash
# Install dependencies
pnpm install

# Start the app
pnpm start
```

### Testing on Device

1. Open the Expo Go app on your smartphone
2. Scan the QR code displayed in the terminal
3. The app will load automatically

### Testing on Emulator

```bash
# iOS Simulator (macOS only)
pnpm ios

# Android Emulator
pnpm android

# Web Browser
pnpm web
```

### Code Quality

```bash
# Run linting
pnpm lint

# Fix linting errors automatically
pnpm lint:fix

# Format code
pnpm format

# Check TypeScript types
pnpm type-check
```

## Technology Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and build tools
- **TypeScript** - Type safety
- **React Navigation** - Screen navigation
- **Zustand** - Lightweight state management
- **i18next** - Internationalization (DE/EN)
- **ESLint + Prettier** - Code quality and formatting

## Features

- Variable grid size (10-30 pixels)
- Adjustable time limits (30-300 seconds)
- Touch-based drawing with PanResponder
- Real-time timer with countdown
- Player management with names and scores
- Responsive design for different screen sizes
- German and English localization
- Clean, minimalist design
- Dark/light theme support

## Project Structure

```
src/
├── components/          # Reusable components
├── screens/            # Screen components
├── navigation/         # Navigation setup
├── stores/            # State management
├── constants/          # App constants
├── types/             # TypeScript types
├── i18n/              # Internationalization
└── theme/             # Theme configuration
```

## Planned Features

- Multiplayer over internet with Socket.io
- Word categories (animals, objects, etc.)
- Score system with highscores
- Game history and statistics
- Sound effects and haptics
- Offline mode with local storage

## License

This project is licensed under the MIT License.
