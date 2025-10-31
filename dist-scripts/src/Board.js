"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Board = void 0;
class Board {
    grid;
    rows;
    cols;
    constructor(rows = 10, cols = 10) {
        this.rows = rows;
        this.cols = cols;
        this.grid = this.createEmptyGrid();
    }
    createEmptyGrid() {
        return Array.from({ length: this.rows }, () => Array(this.cols).fill(0));
    }
    getGrid() {
        return this.grid;
    }
    isValidPosition(shape, row, col) {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c] !== 0) {
                    const newRow = row + r;
                    const newCol = col + c;
                    if (newRow < 0 ||
                        newRow >= this.rows ||
                        newCol < 0 ||
                        newCol >= this.cols ||
                        this.grid[newRow][newCol] !== 0) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    placeShape(shape, row, col) {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c] !== 0) {
                    this.grid[row + r][col + c] = shape[r][c];
                }
            }
        }
    }
    clearLines() {
        let linesCleared = 0;
        const fullRows = [];
        const fullCols = [];
        // Check for full rows
        for (let r = 0; r < this.rows; r++) {
            if (this.grid[r].every(cell => cell !== 0)) {
                fullRows.push(r);
                linesCleared++;
            }
        }
        // Check for full columns
        for (let c = 0; c < this.cols; c++) {
            let isFull = true;
            for (let r = 0; r < this.rows; r++) {
                if (this.grid[r][c] === 0) {
                    isFull = false;
                    break;
                }
            }
            if (isFull) {
                fullCols.push(c);
                linesCleared++;
            }
        }
        // Clear rows
        for (const r of fullRows) {
            for (let c = 0; c < this.cols; c++) {
                this.grid[r][c] = 0;
            }
        }
        // Clear columns
        for (const c of fullCols) {
            for (let r = 0; r < this.rows; r++) {
                this.grid[r][c] = 0;
            }
        }
        return linesCleared;
    }
}
exports.Board = Board;
//# sourceMappingURL=Board.js.map