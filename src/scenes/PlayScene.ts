import Phaser from 'phaser';
import { Board } from '../Board';
import { Shape, SHAPES } from '../Shape';
import { Scoring } from '../Scoring';
import { AudioManager } from '../AudioManager';

export class PlayScene extends Phaser.Scene {
    private audioManager!: AudioManager;
    private board!: Board;
    private scoring!: Scoring;
    private currentShape!: Shape;
    private shapePreview!: Shape[];
    private gridGraphics!: Phaser.GameObjects.Graphics;
    private scoreText!: Phaser.GameObjects.Text;
    private highScoreText!: Phaser.GameObjects.Text;
    private TILE_SIZE = 30;

    constructor() {
        super('PlayScene');
    }

    create() {
        this.audioManager = new AudioManager(this);
        this.audioManager.playMusic('music');
        this.board = new Board();
        this.scoring = new Scoring();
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

    private drawGrid() {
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

    private generateNewShapes() {
        this.shapePreview = [];
        for (let i = 0; i < 3; i++) {
            const randomIndex = Math.floor(Math.random() * SHAPES.length);
            this.shapePreview.push(SHAPES[randomIndex]);
        }
    }

    private displayShapePreview() {
        // Display shape previews on the side of the board
    }

    update() {
        // Game loop
    }
}
