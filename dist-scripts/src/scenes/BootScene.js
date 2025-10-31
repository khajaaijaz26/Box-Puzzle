"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BootScene = void 0;
const phaser_1 = __importDefault(require("phaser"));
class BootScene extends phaser_1.default.Scene {
    constructor() {
        super('BootScene');
    }
    preload() {
        // Load assets here
    }
    create() {
        this.scene.start('MenuScene');
    }
}
exports.BootScene = BootScene;
//# sourceMappingURL=BootScene.js.map