# 2048 Game - React Implementation

A fully functional implementation of the popular 2048 game built with React and Vite. Features a clean, responsive GUI with keyboard controls, configurable board sizes, and score tracking.

## 🎮 Game Features

- **Classic 2048 Gameplay**: Slide tiles to combine numbers and reach 2048
- **Configurable Board Size**: Play on boards from 3×3 to 8×8
- **Keyboard Controls**: Use arrow keys for intuitive gameplay
- **Visual Feedback**: Color-coded tiles with smooth animations
- **Score Tracking**: Real-time score display based on merged tiles
- **Game States**: Win detection (2048) and game over detection
- **Restart Functionality**: Start fresh games anytime

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd 2048-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in terminal)

## 🎯 How to Play

1. **Objective**: Combine tiles with the same number to reach 2048
2. **Controls**: 
   - Use arrow keys (↑↓←→) or click the directional buttons
   - Each move slides all tiles in the chosen direction
3. **Merging**: When two tiles with the same number touch, they merge into one
4. **New Tiles**: After each move, a new tile (2 or 4) appears randomly
5. **Winning**: Reach 2048 to win! You can continue playing for higher scores
6. **Game Over**: When no moves are possible, the game ends

## 🏗️ Technical Implementation

### Architecture

The project follows functional programming principles with a clean separation of concerns:

- **Pure Game Logic** (`src/game/logic.js`): Stateless functions for board operations
- **React Components** (`src/components/`): UI components for board, tiles, controls
- **State Management**: React hooks for game state and user interactions

### Board Size
The game supports configurable board sizes from 3×3 to 8×8. Change the size using the dropdown in the controls panel.

The game works on:
- Desktop computers (keyboard + mouse)
- Tablets (touch controls)
- Mobile phones (touch controls)


