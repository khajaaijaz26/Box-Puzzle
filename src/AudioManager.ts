export class AudioManager {
    private music: Phaser.Sound.BaseSound | null = null;
    private musicVolume: number;
    private sfxVolume: number;
    private isMuted: boolean;

    constructor(private scene: Phaser.Scene) {
        this.musicVolume = this.loadSetting('musicVolume', 0.5);
        this.sfxVolume = this.loadSetting('sfxVolume', 0.5);
        this.isMuted = this.loadSetting('isMuted', false);
    }

    public playMusic(key: string, loop: boolean = true) {
        if (this.music) {
            this.music.stop();
        }
        this.music = this.scene.sound.add(key, { loop, volume: this.musicVolume });
        if (!this.isMuted) {
            this.music.play();
        }
    }

    public stopMusic() {
        if (this.music) {
            this.music.stop();
        }
    }

    public setMusicVolume(volume: number) {
        this.musicVolume = volume;
        if (this.music) {
            (this.music as Phaser.Sound.HTML5AudioSound).volume = volume;
        }
        this.saveSetting('musicVolume', volume);
    }

    public setSfxVolume(volume: number) {
        this.sfxVolume = volume;
        this.saveSetting('sfxVolume', volume);
    }

    public mute() {
        this.isMuted = true;
        if (this.music) {
            this.music.pause();
        }
        this.saveSetting('isMuted', true);
    }

    public unmute() {
        this.isMuted = false;
        if (this.music) {
            this.music.resume();
        }
        this.saveSetting('isMuted', false);
    }

    private loadSetting<T>(key: string, defaultValue: T): T {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    }

    private saveSetting<T>(key: string, value: T) {
        localStorage.setItem(key, JSON.stringify(value));
    }
}
