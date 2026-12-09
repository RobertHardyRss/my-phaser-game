import { Scene, Math } from "phaser";
import { levels } from "../utils/constants";
import { Player } from "../entities/player";

export class MainGame extends Scene {
	player: any; //Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
	platforms: any;
	stars: any;
	saws: any;
	saw: any;

	isGameOver: boolean = false;

	// this is for input from the keyboard
	cursors: any;

	constructor() {
		super(levels.level01);
	}

	create() {
		this.add.image(400, 300, "sky");

		this.platforms = this.physics.add.staticGroup();
		// bottom ground
		this.platforms.create(400, 568, "ground").setScale(2).refreshBody();

		// other platforms
		this.platforms.create(400, 400, "ground");
		this.platforms.create(0, 250, "ground");
		this.platforms.create(800, 250, "ground");

		this.stars = this.physics.add.group({
			key: "star",
			repeat: 11,
			setXY: { x: 12, y: 0, stepX: 70 },
		});

		for (const star of this.stars.getChildren()) {
			star.setBounceY(Math.FloatBetween(0.4, 0.8));
		}

		this.saws = this.physics.add.group();
		// this.spawnSaw();

		this.player = new Player(this, 400, 400);

		this.physics.add.collider(this.player, this.platforms);
		this.physics.add.collider(this.stars, this.platforms);
		this.physics.add.collider(this.saws, this.platforms);
		//this.physics.add.collider(this.player, this.stars);

		this.physics.add.overlap(
			this.player,
			this.stars,
			this.collectStar,
			undefined,
			this,
		);

		this.physics.add.overlap(
			this.player,
			this.saws,
			this.playerHit,
			undefined,
			this,
		);

		this.scene.launch("GameUi");
	}

	update(_time: number, _delta: number): void {
		if (this.isGameOver) {
			this.scene.start(levels.gameOver);
		}

	}

	collectStar(_player: any, star: any) {
		this.registry.inc("score", 1);
		star.destroy();

		let stars = this.stars.getChildren();
		if (stars.length === 0) {
			this.scene.start(levels.level02);
		}
	}

	playerHit(_player: any, _enemy: any) {
		console.log("Player hit!");
		this.isGameOver = true;
	}

	spawnSaw(): void {
		const saw = this.saws.create(400, 200, "blocks", "saw");
		saw
			.setScale(0.25)
			.setCollideWorldBounds(true)
			.setVelocityX(Math.Between(-300, 300))
			.setVelocityY(Math.Between(-300, 300))
			.setBounce(1);

		saw.body.setAllowGravity(true);
	}
}
