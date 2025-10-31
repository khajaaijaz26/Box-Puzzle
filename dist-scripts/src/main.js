"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const phaser_1 = __importDefault(require("phaser"));
const BootScene_1 = require("./scenes/BootScene");
const MenuScene_1 = require("./scenes/MenuScene");
const PlayScene_1 = require("./scenes/PlayScene");
const SettingsScene_1 = require("./scenes/SettingsScene");
const CreditsScene_1 = require("./scenes/CreditsScene");
const config = {
    type: phaser_1.default.AUTO,
    width: 400,
    height: 600,
    parent: 'game',
    scene: [BootScene_1.BootScene, MenuScene_1.MenuScene, PlayScene_1.PlayScene, SettingsScene_1.SettingsScene, CreditsScene_1.CreditsScene],
    backgroundColor: '#1a1a1a',
    scale: {
        mode: phaser_1.default.Scale.FIT,
        autoCenter: phaser_1.default.Scale.CENTER_BOTH
    }
};
new phaser_1.default.Game(config);
//# sourceMappingURL=main.js.map