import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AudioManager } from '../src/AudioManager';

// Mock Phaser's sound manager and scene
const mockSound = {
    add: vi.fn(() => ({
        play: vi.fn(),
        stop: vi.fn(),
        pause: vi.fn(),
        resume: vi.fn(),
        volume: 1
    })),
};

const mockScene = {
    sound: mockSound
};

describe('AudioManager', () => {
    let audioManager: AudioManager;

    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();
        audioManager = new AudioManager(mockScene as any);
    });

    it('should load settings from localStorage', () => {
        localStorage.setItem('musicVolume', '0.75');
        localStorage.setItem('sfxVolume', '0.25');
        localStorage.setItem('isMuted', 'true');

        const newAudioManager = new AudioManager(mockScene as any);
        expect(newAudioManager['musicVolume']).toBe(0.75);
        expect(newAudioManager['sfxVolume']).toBe(0.25);
        expect(newAudioManager['isMuted']).toBe(true);
    });

    it('should save music volume to localStorage', () => {
        audioManager.setMusicVolume(0.8);
        expect(localStorage.getItem('musicVolume')).toBe('0.8');
    });

    it('should save SFX volume to localStorage', () => {
        audioManager.setSfxVolume(0.3);
        expect(localStorage.getItem('sfxVolume')).toBe('0.3');
    });

    it('should save mute state to localStorage', () => {
        audioManager.mute();
        expect(localStorage.getItem('isMuted')).toBe('true');
        audioManager.unmute();
        expect(localStorage.getItem('isMuted')).toBe('false');
    });
});
