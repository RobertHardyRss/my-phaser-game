import { Scene, Math } from "phaser";
import { gameSettings } from "../utils/constants";
import { Player } from "../entities/player";

export class BaseLevel extends Scene {
	player: any; //Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
	playerSpawn: Math.Vector2 = new Math.Vector2(
		gameSettings.midX,
		gameSettings.midY,
	);
	platforms: any;
	stars: any;
	enemies: any;
	nextLevel: string;
	isGameOver: boolean = false;
	cursors: any;

	setupDefaults() {
		const sky = this.add.image(gameSettings.midX, gameSettings.midY, "sky");
		sky.setToBack();

		this.player = new Player(this, this.playerSpawn.x, this.playerSpawn.y);

		this.platforms = this.physics.add.staticGroup();
		// bottom ground
		this.platforms
			.create(gameSettings.midX, gameSettings.height + 20, "ground")
			.setScale(3)
			.refreshBody();

		this.stars = this.physics.add.group({
			key: "star",
			repeat: 10,
			setXY: { x: 50, y: 20, stepX: gameSettings.width / 10 },
		});

		for (const star of this.stars.getChildren()) {
			star.setBounceY(Math.FloatBetween(0.5, 0.8));
		}

		this.enemies = this.physics.add.group();

		this.scene.launch("GameUi");
		this.setupColliders();
	}

	private setupColliders() {
		this.physics.add.collider(this.player, this.platforms);
		this.physics.add.collider(this.stars, this.platforms);
		this.physics.add.collider(this.enemies, this.platforms);

		this.physics.add.overlap(
			this.player,
			this.stars,
			this.collectStar,
			undefined,
			this,
		);

		this.physics.add.overlap(
			this.player,
			this.enemies,
			this.playerHit,
			undefined,
			this,
		);
	}

	collectStar(_player: any, star: any) {
		this.registry.inc("score", 1);
		star.destroy();

		let stars = this.stars.getChildren();
		if (stars.length === 0) {
			this.scene.start(this.nextLevel);
		}
	}

	playerHit(_player: any, _enemy: any) {
		console.log("Player hit!");
		this.isGameOver = true;
	}

	spawnSaw(): void {
		const saw = this.enemies.create(400, 200, "blocks", "saw");
		saw
			.setScale(0.25)
			.setCollideWorldBounds(true)
			.setVelocityX(Math.Between(-300, 300))
			.setVelocityY(Math.Between(-300, 300))
			.setBounce(1);

		saw.body.setAllowGravity(true);
	}

	spawnSpike(x: number, y: number): void {
		const spikes = this.enemies.create(x, y, "blocks", "tallspikes");
		spikes.setScale(0.25);
		spikes.body.setAllowGravity(false);
	}

	spawnBouncer(x: number, y: number): void {
		const saw = this.enemies.create(x, y, "blocks", "yellowmonster");
		saw
			.setScale(0.25)
			.setCollideWorldBounds(true)
			.setVelocityX(0)
			.setVelocityY(200)
			.setBounce(1);

		saw.body.setAllowGravity(false);
	}

	spawnSlider(x: number, y: number): void {
		const saw = this.enemies.create(x, y, "blocks", "redmonster");
		saw
			.setScale(0.25)
			.setCollideWorldBounds(true)
			.setVelocityX(200)
			.setVelocityY(0)
			.setBounce(1);

		saw.body.setAllowGravity(false);
	}

	randomizeStarPositions() {
		for (const star of this.stars.getChildren()) {
			star.setPosition(
				Math.Between(10, gameSettings.width - 10),
				Math.Between(10, gameSettings.height - 50),
			);
		}
	}
}
