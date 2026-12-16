import { levels } from "../utils/constants";
import { BaseLevel } from "./base-level";

export class Level02 extends BaseLevel {
	constructor() {
		super(levels.level02);
		this.nextLevel = levels.level01;
	}

	create() {
		this.setupDefaults();
	}

	update(_time: number, _delta: number): void {
		if (this.isGameOver) {
			this.scene.start(levels.gameOver);
		}
	}
}
