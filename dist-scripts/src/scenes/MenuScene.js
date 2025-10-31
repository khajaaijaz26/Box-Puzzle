"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuScene = void 0;
const phaser_1 = __importDefault(require("phaser"));
class MenuScene extends phaser_1.default.Scene {
    constructor() {
        super('MenuScene');
    }
    create() {
        const { width, height } = this.scale;
        this.add.text(width / 2, height / 2 - 100, 'Block Puzzle', {
            fontSize: '48px',
            color: '#fff'
        }).setOrigin(0.5);
        const playButton = this.add.text(width / 2, height / 2, 'Play', {
            fontSize: '32px',
            color: '#fff',
            backgroundColor: '#333',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();
        playButton.on('pointerdown', () => {
            this.scene.start('PlayScene');
        });
        const settingsButton = this.add.text(width / 2, height / 2 + 60, 'Settings', {
            fontSize: '32px',
            color: '#fff',
            backgroundColor: '#333',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();
        settingsButton.on('pointerdown', () => {
            this.scene.start('SettingsScene');
        });
        const creditsButton = this.add.text(width / 2, height / 2 + 120, 'Credits', {
            fontSize: '32px',
            color: '#fff',
            backgroundColor: '#333',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();
        creditsButton.on('pointerdown', () => {
            this.scene.start('CreditsScene');
        });
    }
}
exports.MenuScene = MenuScene;
//# sourceMappingURL=MenuScene.js.map