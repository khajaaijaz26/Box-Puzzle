"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SHAPES = exports.Shape = void 0;
class Shape {
    shape;
    color;
    constructor(shape, color) {
        this.shape = shape;
        this.color = color;
    }
    getShape() {
        return this.shape;
    }
    getColor() {
        return this.color;
    }
}
exports.Shape = Shape;
exports.SHAPES = [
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
//# sourceMappingURL=Shape.js.map