import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        this.load.audio('music', 'assets/audio/peaceful-music.wav');
    }

    create() {
        this.scene.start('MenuScene');
    }
}
