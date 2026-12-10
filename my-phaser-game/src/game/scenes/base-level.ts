import { Scene, Math } from "phaser";

export class BaseLevel extends Scene {
	player: any; //Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
	platforms: any;
	stars: any;
	enemies: any;
	nextLevel: string;
	isGameOver: boolean = false;
	cursors: any;

	setupColliders() {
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
}
