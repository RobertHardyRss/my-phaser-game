import { Scene } from "phaser";
import { gameSettings, levels } from "../utils/constants";

export class GameOver extends Scene {
	constructor() {
		super(levels.gameOver);
	}

	create() {
		let gameOverText = this.add.text(
			gameSettings.midX,
			gameSettings.midY,
			"Game Over",
			{
				fontFamily: "Arial Black",
				fontSize: 64,
				stroke: "#000000",
				strokeThickness: 6,
			},
		);

		gameOverText.setOrigin(0.5);
	}
}
