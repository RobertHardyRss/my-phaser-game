import { Scene, Math } from "phaser";

export class MainGame extends Scene {
	player: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
	platforms: any;
	stars: any;
	saws: any;
	saw: any;

	isGameOver: boolean = false;

	// this is for input from the keyboard
	cursors: any;

	constructor() {
		super("MainGame");

		console.log("MainGame constuctor");
	}

	// provided by phaser, preloads assets like images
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

		this.saw = this.physics.add.sprite(400, 200, "blocks", "saw");
		this.saw.setScale(0.25);
		this.saw.setCollideWorldBounds(true);
		this.saw.body.setAllowGravity(false);
		this.saw.setVelocityX(Math.Between(-300, 300));
		this.saw.setVelocityY(Math.Between(-300, 300));
		this.saw.setBounce(1);

		this.player = this.physics.add.sprite(400, 400, "dude");
		this.player.setBounce(0.2);
		this.player.setCollideWorldBounds(true);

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

		this.cursors = this.input.keyboard?.createCursorKeys();
		console.log("What's in cursors", this.cursors);

		this.physics.add.collider(this.player, this.platforms);
		this.physics.add.collider(this.stars, this.platforms);
		this.physics.add.collider(this.saw, this.platforms);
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
			this.saw,
			this.playerHit,
			undefined,
			this,
		);
	}

	update(time: number, delta: number): void {
		if (this.isGameOver) {
			return;
		}

		const { left, right, up } = this.cursors;

		if (left.isDown) {
			this.player.setVelocityX(-160);
			this.player.anims.play("left", true);
		} else if (right.isDown) {
			this.player.setVelocityX(160);
			this.player.anims.play("right", true);
		} else {
			this.player.setVelocityX(0);
			this.player.anims.play("stop", true);
		}

		if (up.isDown && this.player.body.touching.down) {
			this.player.setVelocityY(-330);
		}
	}

	collectStar(
		player: Phaser.Physics.Arcade.Body,
		star: Phaser.Physics.Arcade.Body,
	) {
		console.log(star);
		star.destroy();
	}

	playerHit(player: any, enemy: any) {
		console.log("Player hit!");
		this.isGameOver = true;
	}
}
