export class Shape {
    private shape: number[][];
    private color: number;

    constructor(shape: number[][], color: number) {
        this.shape = shape;
        this.color = color;
    }

    public getShape(): number[][] {
        return this.shape;
    }

    public getColor(): number {
        return this.color;
    }
}

export const SHAPES = [
    // I-shape
    new Shape([
        [1, 1, 1, 1]
    ], 0xff0000),
    new Shape([
        [1],
        [1],
        [1],
        [1]
    ], 0xff0000),

    // L-shape
    new Shape([
        [1, 0],
        [1, 0],
        [1, 1]
    ], 0x00ff00),
    new Shape([
        [1, 1, 1],
        [1, 0, 0]
    ], 0x00ff00),

    // J-shape
    new Shape([
        [0, 1],
        [0, 1],
        [1, 1]
    ], 0x0000ff),
    new Shape([
        [1, 0, 0],
        [1, 1, 1]
    ], 0x0000ff),

    // T-shape
    new Shape([
        [1, 1, 1],
        [0, 1, 0]
    ], 0xffff00),
    new Shape([
        [0, 1, 0],
        [1, 1, 1]
    ], 0xffff00),

    // O-shape
    new Shape([
        [1, 1],
        [1, 1]
    ], 0xff00ff),

    // S-shape
    new Shape([
        [0, 1, 1],
        [1, 1, 0]
    ], 0x00ffff),
    new Shape([
        [1, 0],
        [1, 1],
        [0, 1]
    ], 0x00ffff),

    // Z-shape
    new Shape([
        [1, 1, 0],
        [0, 1, 1]
    ], 0xffa500),
    new Shape([
        [0, 1],
        [1, 1],
        [1, 0]
    ], 0xffa500),

    // Single block
    new Shape([[1]], 0x800080),

    // 2-block
    new Shape([[1, 1]], 0x800080),
    new Shape([
        [1],
        [1]
    ], 0x800080),

    // 3-block
    new Shape([[1, 1, 1]], 0x800080),
    new Shape([
        [1],
        [1],
        [1]
    ], 0x800080),
];
