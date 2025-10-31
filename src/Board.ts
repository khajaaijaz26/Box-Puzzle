export class Board {
    private grid: number[][];
    private rows: number;
    private cols: number;

    constructor(rows: number = 10, cols: number = 10) {
        this.rows = rows;
        this.cols = cols;
        this.grid = this.createEmptyGrid();
    }

    private createEmptyGrid(): number[][] {
        return Array.from({ length: this.rows }, () => Array(this.cols).fill(0));
    }

    public getGrid(): number[][] {
        return this.grid;
    }

    public isValidPosition(shape: number[][], row: number, col: number): boolean {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c] !== 0) {
                    const newRow = row + r;
                    const newCol = col + c;

                    if (
                        newRow < 0 ||
                        newRow >= this.rows ||
                        newCol < 0 ||
                        newCol >= this.cols ||
                        this.grid[newRow][newCol] !== 0
                    ) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    public placeShape(shape: number[][], row: number, col: number): void {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c] !== 0) {
                    this.grid[row + r][col + c] = shape[r][c];
                }
            }
        }
    }

    public clearLines(): number {
        let linesCleared = 0;
        const fullRows: number[] = [];
        const fullCols: number[] = [];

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
