"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayScene = void 0;
const phaser_1 = __importDefault(require("phaser"));
const Board_1 = require("../Board");
const Shape_1 = require("../Shape");
const Scoring_1 = require("../Scoring");
class PlayScene extends phaser_1.default.Scene {
    board;
    scoring;
    currentShape;
    shapePreview;
    gridGraphics;
    scoreText;
    highScoreText;
    TILE_SIZE = 30;
    constructor() {
        super('PlayScene');
    }
    create() {
        this.board = new Board_1.Board();
        this.scoring = new Scoring_1.Scoring();
        this.shapePreview = [];
        this.gridGraphics = this.add.graphics();
        this.drawGrid();
        this.scoreText = this.add.text(10, 10, `Score: ${this.scoring.getScore()}`, {
            fontSize: '24px',
            color: '#fff'
        });
        this.highScoreText = this.add.text(10, 40, `High Score: ${this.scoring.getHighScore()}`, {
            fontSize: '24px',
            color: '#fff'
        });
        this.generateNewShapes();
        this.displayShapePreview();
    }
    drawGrid() {
        this.gridGraphics.clear();
        const grid = this.board.getGrid();
        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[r].length; c++) {
                if (grid[r][c] !== 0) {
                    this.gridGraphics.fillStyle(grid[r][c]);
                    this.gridGraphics.fillRect(c * this.TILE_SIZE, r * this.TILE_SIZE, this.TILE_SIZE, this.TILE_SIZE);
                }
                this.gridGraphics.lineStyle(1, 0x333333);
                this.gridGraphics.strokeRect(c * this.TILE_SIZE, r * this.TILE_SIZE, this.TILE_SIZE, this.TILE_SIZE);
            }
        }
    }
    generateNewShapes() {
        this.shapePreview = [];
        for (let i = 0; i < 3; i++) {
            const randomIndex = Math.floor(Math.random() * Shape_1.SHAPES.length);
            this.shapePreview.push(Shape_1.SHAPES[randomIndex]);
        }
    }
    displayShapePreview() {
        // Display shape previews on the side of the board
    }
    update() {
        // Game loop
    }
}
exports.PlayScene = PlayScene;
//# sourceMappingURL=PlayScene.js.map