import { gameSettings, levels } from "../utils/constants";
import { BaseLevel } from "./base-level";

export class Level01 extends BaseLevel {
	constructor() {
		super(levels.level01);
		this.nextLevel = levels.level02;
	}

	create() {
		this.playerSpawn.x = 20;
		this.playerSpawn.y = gameSettings.height - 60;

		this.setupDefaults();
		this.randomizeStarPositions();

		this.platforms
			.create(gameSettings.midX, 150, "ground")
			.setScale(0.5, 1)
			.refreshBody();

		this.platforms.create(100, 280, "ground");
		this.platforms.create(gameSettings.width - 100, 280, "ground");

		this.platforms.create(200, 450, "ground");
		this.platforms.create(gameSettings.width - 200, 450, "ground");

		this.platforms.create(gameSettings.midX, 600, "ground");

		this.spawnBouncer(600, gameSettings.midY);
		this.spawnBouncer(380, gameSettings.midY - 100);
		this.spawnSlider(gameSettings.midX, 280);
	}

	update(_time: number, _delta: number): void {
		if (this.isGameOver) {
			this.scene.start(levels.gameOver);
		}
	}
}
