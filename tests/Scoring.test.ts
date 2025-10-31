import { describe, it, expect, beforeEach } from 'vitest';
import { Scoring } from '../src/Scoring';

describe('Scoring', () => {
    let scoring: Scoring;

    beforeEach(() => {
        localStorage.clear();
        scoring = new Scoring();
    });

    it('should initialize with a score of 0 and a high score from localStorage', () => {
        localStorage.setItem('highScore', '1000');
        const newScoring = new Scoring();
        expect(newScoring.getScore()).toBe(0);
        expect(newScoring.getHighScore()).toBe(1000);
    });

    it('should update the score when lines are cleared', () => {
        scoring.updateScore(1);
        expect(scoring.getScore()).toBe(10);
        scoring.updateScore(2);
        expect(scoring.getScore()).toBe(10 + 20 * 2); // 10 + 40 = 50
    });

    it('should reset the combo when no lines are cleared', () => {
        scoring.updateScore(1);
        expect(scoring.getScore()).toBe(10);
        scoring.updateScore(0);
        scoring.updateScore(1);
        expect(scoring.getScore()).toBe(20);
    });

    it('should update the high score and save it to localStorage', () => {
        scoring.updateScore(10);
        expect(scoring.getScore()).toBe(100);
        expect(scoring.getHighScore()).toBe(100);
        expect(localStorage.getItem('highScore')).toBe('100');
    });
});
