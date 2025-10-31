"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsScene = void 0;
const phaser_1 = __importDefault(require("phaser"));
class SettingsScene extends phaser_1.default.Scene {
    constructor() {
        super('SettingsScene');
    }
    create() {
        const { width, height } = this.scale;
        this.add.text(width / 2, height / 2 - 100, 'Settings', {
            fontSize: '48px',
            color: '#fff'
        }).setOrigin(0.5);
        const backButton = this.add.text(width / 2, height / 2 + 100, 'Back', {
            fontSize: '32px',
            color: '#fff',
            backgroundColor: '#333',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();
        backButton.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}
exports.SettingsScene = SettingsScene;
//# sourceMappingURL=SettingsScene.js.map