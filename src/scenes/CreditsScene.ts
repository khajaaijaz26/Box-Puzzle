import Phaser from 'phaser';

export class CreditsScene extends Phaser.Scene {
    constructor() {
        super('CreditsScene');
    }

    create() {
        const { width, height } = this.scale;

        this.add.text(width / 2, height / 2 - 100, 'Credits', {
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
