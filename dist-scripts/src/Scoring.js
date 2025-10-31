"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Scoring = void 0;
class Scoring {
    score;
    highScore;
    combo;
    constructor() {
        this.score = 0;
        this.highScore = this.loadHighScore();
        this.combo = 1;
    }
    getScore() {
        return this.score;
    }
    getHighScore() {
        return this.highScore;
    }
    updateScore(linesCleared) {
        if (linesCleared > 0) {
            const baseScore = 10 * linesCleared;
            this.score += baseScore * this.combo;
            this.combo++;
        }
        else {
            this.combo = 1;
        }
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }
    }
    loadHighScore() {
        const highScore = localStorage.getItem('highScore');
        return highScore ? parseInt(highScore, 10) : 0;
    }
    saveHighScore() {
        localStorage.setItem('highScore', this.highScore.toString());
    }
}
exports.Scoring = Scoring;
//# sourceMappingURL=Scoring.js.map