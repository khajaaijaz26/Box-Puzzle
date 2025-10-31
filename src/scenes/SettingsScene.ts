import Phaser from 'phaser';
import { AudioManager } from '../AudioManager';

export class SettingsScene extends Phaser.Scene {
    private audioManager!: AudioManager;

    constructor() {
        super('SettingsScene');
    }

    create() {
        this.audioManager = new AudioManager(this);
        const { width, height } = this.scale;

        this.add.text(width / 2, 50, 'Settings', { fontSize: '48px', color: '#fff' }).setOrigin(0.5);

        // Music Volume
        this.add.text(width / 2, 150, 'Music Volume', { fontSize: '24px', color: '#fff' }).setOrigin(0.5);
        const musicVolumeSlider = this.add.dom(width / 2, 180, 'input', {
            type: 'range',
            min: '0',
            max: '1',
            step: '0.01',
            value: this.audioManager['musicVolume']
        });
        musicVolumeSlider.on('input', (event: any) => {
            this.audioManager.setMusicVolume(parseFloat(event.target.value));
        });

        // SFX Volume
        this.add.text(width / 2, 250, 'SFX Volume', { fontSize: '24px', color: '#fff' }).setOrigin(0.5);
        const sfxVolumeSlider = this.add.dom(width / 2, 280, 'input', {
            type: 'range',
            min: '0',
            max: '1',
            step: '0.01',
            value: this.audioManager['sfxVolume']
        });
        sfxVolumeSlider.on('input', (event: any) => {
            this.audioManager.setSfxVolume(parseFloat(event.target.value));
        });

        // Mute Toggle
        const muteButton = this.add.text(width / 2, 350, this.audioManager['isMuted'] ? 'Unmute' : 'Mute', {
            fontSize: '32px',
            color: '#fff',
            backgroundColor: '#333',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();

        muteButton.on('pointerdown', () => {
            if (this.audioManager['isMuted']) {
                this.audioManager.unmute();
                muteButton.setText('Mute');
            } else {
                this.audioManager.mute();
                muteButton.setText('Unmute');
            }
        });

        // Back Button
        const backButton = this.add.text(width / 2, height - 50, 'Back', {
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
