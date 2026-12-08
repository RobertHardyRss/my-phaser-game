import { Scene } from "phaser";
import { levels } from "../utils/constants";

export class PreLoader extends Scene {
	constructor() {
		super(levels.preLoader);
	}

	init() {
		this.registry.set("score", 0);
	}

	preload() {
		this.load.image("sky", "assets/sky.png");
		this.load.image("ground", "assets/platform.png");
		this.load.image("star", "assets/star.png");
		this.load.spritesheet("dude", "assets/dude.png", {
			frameWidth: 32,
			frameHeight: 48,
		});

		this.load.atlas("blocks", "assets/blocks.png", "assets/blocks.json");
	}

	create() {
		// define player animations
		this.anims.create({
			key: "left",
			frames: this.anims.generateFrameNumbers("dude", {
				start: 0,
				end: 3,
			}),
			repeat: -1,
			frameRate: 10,
		});

		this.anims.create({
			key: "stop",
			frames: this.anims.generateFrameNumbers("dude", {
				start: 4,
				end: 4,
			}),
			repeat: -1,
			frameRate: 10,
		});

		this.anims.create({
			key: "right",
			frames: this.anims.generateFrameNumbers("dude", {
				start: 5,
				end: 8,
			}),
			repeat: -1,
			frameRate: 10,
		});

		this.scene.start(levels.level01);
	}
}
