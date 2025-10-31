export class Scoring {
    private score: number;
    private highScore: number;
    private combo: number;

    constructor() {
        this.score = 0;
        this.highScore = this.loadHighScore();
        this.combo = 1;
    }

    public getScore(): number {
        return this.score;
    }

    public getHighScore(): number {
        return this.highScore;
    }

    public updateScore(linesCleared: number): void {
        if (linesCleared > 0) {
            const baseScore = 10 * linesCleared;
            this.score += baseScore * this.combo;
            this.combo++;
        } else {
            this.combo = 1;
        }

        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }
    }

    private loadHighScore(): number {
        const highScore = localStorage.getItem('highScore');
        return highScore ? parseInt(highScore, 10) : 0;
    }

    private saveHighScore(): void {
        localStorage.setItem('highScore', this.highScore.toString());
    }
}
