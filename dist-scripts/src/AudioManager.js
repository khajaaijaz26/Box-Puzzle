"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioManager = void 0;
class AudioManager {
    scene;
    music = null;
    musicVolume;
    sfxVolume;
    isMuted;
    constructor(scene) {
        this.scene = scene;
        this.musicVolume = this.loadSetting('musicVolume', 0.5);
        this.sfxVolume = this.loadSetting('sfxVolume', 0.5);
        this.isMuted = this.loadSetting('isMuted', false);
    }
    playMusic(key, loop = true) {
        if (this.music) {
            this.music.stop();
        }
        this.music = this.scene.sound.add(key, { loop, volume: this.musicVolume });
        if (!this.isMuted) {
            this.music.play();
        }
    }
    stopMusic() {
        if (this.music) {
            this.music.stop();
        }
    }
    setMusicVolume(volume) {
        this.musicVolume = volume;
        if (this.music) {
            this.music.volume = volume;
        }
        this.saveSetting('musicVolume', volume);
    }
    setSfxVolume(volume) {
        this.sfxVolume = volume;
        this.saveSetting('sfxVolume', volume);
    }
    mute() {
        this.isMuted = true;
        if (this.music) {
            this.music.pause();
        }
        this.saveSetting('isMuted', true);
    }
    unmute() {
        this.isMuted = false;
        if (this.music) {
            this.music.resume();
        }
        this.saveSetting('isMuted', false);
    }
    loadSetting(key, defaultValue) {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    }
    saveSetting(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }
}
exports.AudioManager = AudioManager;
//# sourceMappingURL=AudioManager.js.map