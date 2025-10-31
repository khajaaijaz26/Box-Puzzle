# Puzzle Box

A lightweight, original block puzzle game built with Phaser 3 and TypeScript.

## Gameplay

- **Grid:** 10x10
- **Shapes:** Drag and drop shapes of 1-5 blocks onto the grid.
- **Clearing:** Complete rows or columns to clear them from the grid.
- **Scoring:** Earn points for placing shapes and clearing lines. Build up a combo multiplier for consecutive clears.
- **High Score:** Your high score is saved locally.

## Development

### Prerequisites

- Node.js (v18+)
- npm

### Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo.git
    cd your-repo
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The game will be available at `http://localhost:8080`.

### Building for Production

To create a production build, run:

```bash
npm run build
```

The compiled files will be in the `dist/` directory.

### Running Tests

To run the unit tests, use:

```bash
npm test
```

## Music Licensing

The music in this game is procedurally generated and licensed under the **Creative Commons Zero v1.0 Universal (CC0 1.0)** license. You are free to share, adapt, and use the music for any purpose, even commercially, without asking for permission.

For more details, see the `LICENSE` file in the `public/assets/audio` directory.

### Swapping Tracks

To replace the generated music with your own, simply replace the `peaceful-music.wav` file in the `public/assets/audio` directory with your own audio file. Then, update the `BootScene.ts` file to load your new track.
