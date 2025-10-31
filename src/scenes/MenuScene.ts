import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        const { width, height } = this.scale;

        // "Tap to enable audio" prompt
        if (!this.sound.context.state || this.sound.context.state === 'suspended') {
            const overlay = this.add.rectangle(0, 0, width, height, 0x000000, 0.5).setOrigin(0);
            const text = this.add.text(width / 2, height / 2, 'Tap to enable audio', {
                fontSize: '24px',
                color: '#fff',
                backgroundColor: '#333',
                padding: { x: 10, y: 5 }
            }).setOrigin(0.5);

            this.input.once('pointerdown', () => {
                this.sound.resumeAll();
                overlay.destroy();
                text.destroy();
            });
        }

        this.add.text(width / 2, height / 2 - 100, 'Puzzle Box', {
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
