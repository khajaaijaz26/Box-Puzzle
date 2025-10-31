import { describe, it, expect, beforeEach } from 'vitest';
import { Board } from '../src/Board';

describe('Board', () => {
    let board: Board;

    beforeEach(() => {
        board = new Board(10, 10);
    });

    it('should create an empty grid', () => {
        const grid = board.getGrid();
        expect(grid.length).toBe(10);
        expect(grid[0].length).toBe(10);
        expect(grid.every(row => row.every(cell => cell === 0))).toBe(true);
    });

    it('should place a shape on the grid', () => {
        const shape = [[1, 1], [1, 1]];
        board.placeShape(shape, 0, 0);
        const grid = board.getGrid();
        expect(grid[0][0]).toBe(1);
        expect(grid[0][1]).toBe(1);
        expect(grid[1][0]).toBe(1);
        expect(grid[1][1]).toBe(1);
    });

    it('should detect valid and invalid positions', () => {
        const shape = [[1]];
        board.placeShape(shape, 0, 0);
        expect(board.isValidPosition(shape, 0, 0)).toBe(false); // Overlap
        expect(board.isValidPosition(shape, 10, 10)).toBe(false); // Out of bounds
        expect(board.isValidPosition(shape, 1, 1)).toBe(true);
    });

    it('should clear full rows', () => {
        const grid = board.getGrid();
        for (let c = 0; c < 10; c++) {
            grid[5][c] = 1;
        }
        const linesCleared = board.clearLines();
        expect(linesCleared).toBe(1);
        expect(grid[5].every(cell => cell === 0)).toBe(true);
    });

    it('should clear full columns', () => {
        const grid = board.getGrid();
        for (let r = 0; r < 10; r++) {
            grid[r][5] = 1;
        }
        const linesCleared = board.clearLines();
        expect(linesCleared).toBe(1);
        for (let r = 0; r < 10; r++) {
            expect(grid[r][5]).toBe(0);
        }
    });
});
