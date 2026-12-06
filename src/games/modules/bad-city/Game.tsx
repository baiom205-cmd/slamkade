"use client";

import * as Phaser from "phaser";
import { useEffect, useRef, useState } from "react";
import type { GameRuntimeProps } from "@/games/types";
import type { GameProgressSnapshot, JsonObject } from "@/games/sdk/persistence";
import { GAME_DEFEAT_TITLE } from "@/games/constants";

type TouchState = {
  left: boolean;
  right: boolean;
  jump: boolean;
  punch: boolean;
  kick: boolean;
  hook: boolean;
};

type EnemyKind = "thug" | "heavy" | "agile" | "armored" | "boss";
type EnemyState = "approach" | "windup" | "charging" | "recover" | "hit" | "defeated";
type EnemySprite = Phaser.Physics.Arcade.Sprite & { body: Phaser.Physics.Arcade.Body } & {
  hp: number;
  maxHp: number;
  kind: EnemyKind;
  nextAttackAt: number;
  speed: number;
  motionOffset: number;
  state: EnemyState;
  stateUntil: number;
  shadow: Phaser.GameObjects.Ellipse;
  healthBar: Phaser.GameObjects.Graphics;
  alert?: Phaser.GameObjects.Text;
  attackStyle?: "strike" | "charge" | "slam";
  attackHit?: boolean;
  bossAttackCount?: number;
  phaseTwo?: boolean;
};

type SaveData = {
  bestScore: number;
  bestWave: number;
  checkpointWave: number;
  checkpointScore: number;
  totalKills: number;
};

const WIDTH = 960;
const HEIGHT = 540;
const WORLD_WIDTH = 1440; // compact stage: 1.5 viewport widths
const GROUND_TOP = 455; // move fighters into the visual center of the illustrated street
const HERO_SCALE = 0.31;
const CHARACTER_VISUAL_BOOST = 1.70; // hero visual scale; world-space hitbox stays unchanged
const ENEMY_VISUAL_BOOST = 1.80; // a small extra size increase for regular enemies
const BOSS_VISUAL_BOOST = 1.30; // slightly smaller Mayor boss
const HERO_BODY_WIDTH = 118;
const HERO_BODY_HEIGHT = 340;
const PLAYER_MAX_HEALTH = 130; // +30% vita iniziale rispetto alla V1

const EMPTY_TOUCH: TouchState = { left: false, right: false, jump: false, punch: false, kick: false, hook: false };

function numberOr(value: unknown, fallback: number) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function readSave(snapshot: GameProgressSnapshot | null): SaveData {
  const data = snapshot?.data;
  if (!data) return { bestScore: 0, bestWave: 1, checkpointWave: 1, checkpointScore: 0, totalKills: 0 };
  return {
    bestScore: Math.max(0, numberOr(data.bestScore, 0)),
    bestWave: Math.max(1, numberOr(data.bestWave, 1)),
    checkpointWave: Math.max(1, numberOr(data.checkpointWave, 1)),
    // Older V1 saves already stored lastRunScore. Use it as a migration fallback
    // so existing players keep their current score when resuming a checkpoint.
    checkpointScore: Math.max(0, numberOr(data.checkpointScore, numberOr(data.lastRunScore, 0))),
    totalKills: Math.max(0, numberOr(data.totalKills, 0)),
  };
}

class BadCityScene extends Phaser.Scene {
  private bridge: GameRuntimeProps["bridge"];
  private touch: TouchState;
  private reportSave: (message: string) => void;

  private hero!: Phaser.Physics.Arcade.Sprite & { body: Phaser.Physics.Arcade.Body };
  private heroShadow!: Phaser.GameObjects.Ellipse;
  private enemies!: Phaser.Physics.Arcade.Group;
  private ground!: Phaser.GameObjects.Rectangle;
  private fightPlane?: Phaser.GameObjects.Graphics;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private hudGraphics!: Phaser.GameObjects.Graphics;
  private scoreText!: Phaser.GameObjects.Text;
  private waveText!: Phaser.GameObjects.Text;
  private statusText!: Phaser.GameObjects.Text;
  private bestText!: Phaser.GameObjects.Text;
  private bossLabel!: Phaser.GameObjects.Text;
  private bossBar!: Phaser.GameObjects.Graphics;
  private comboText!: Phaser.GameObjects.Text;
  private specialLabel!: Phaser.GameObjects.Text;
  private healthText!: Phaser.GameObjects.Text;
  private bossWarningBack?: Phaser.GameObjects.Rectangle;
  private bossWarningText?: Phaser.GameObjects.Text;
  private districtLayer?: Phaser.GameObjects.Image;
  private districtOverlay?: Phaser.GameObjects.Rectangle;
  private currentDistrict = -1;
  private trafficCar?: Phaser.GameObjects.Image;
  private trafficWheels: Phaser.GameObjects.Container[] = [];
  private trafficWheelAngle = 0;
  private trafficStreakNextAt = 0;
  private trafficWarning?: Phaser.GameObjects.Container;
  private victoryGirl?: Phaser.GameObjects.Image;
  private trafficKills = 0;
  private trafficThreshold = 6;
  private trafficPending = false;
  private trafficDirection: 1 | -1 = 1;
  private trafficHitHero = false;
  private trafficSmokeNextAt = 0;
  private trafficCarEndX = 0;
  private heroKnockedDownUntil = 0;
  private celebrationActive = false;
  private victoryOverlay?: Phaser.GameObjects.Container;

  private started = false;
  private ended = false;
  private transitioning = false;
  private score = 0;
  private kills = 0;
  private health = PLAYER_MAX_HEALTH;
  private wave = 1;
  private bestScore = 0;
  private bestWave = 1;
  private checkpointWave = 1;
  private checkpointScore = 0;
  private totalKills = 0;
  private remainingToSpawn = 0;
  private nextSpawnAt = 0;
  private bossPending = false;
  private bossSpawned = false;
  private playerInvulnerableUntil = 0;
  private nextPlayerAttackAt = 0;
  private attackLockedUntil = 0;
  private comboCount = 0;
  private comboExpiresAt = 0;
  private specialCharge = 0;
  private touchPrevious: TouchState = { ...EMPTY_TOUCH };

  constructor(options: {
    bridge: GameRuntimeProps["bridge"];
    touch: TouchState;
    initialSave: SaveData;
    reportSave: (message: string) => void;
  }) {
    super({ key: "BadCityScene" });
    this.bridge = options.bridge;
    this.touch = options.touch;
    this.reportSave = options.reportSave;
    this.bestScore = options.initialSave.bestScore;
    this.bestWave = options.initialSave.bestWave;
    this.checkpointWave = options.initialSave.checkpointWave;
    this.checkpointScore = options.initialSave.checkpointScore;
    this.totalKills = options.initialSave.totalKills;
  }

  preload() {
    const root = "/games/bad-city/";
    this.load.on(Phaser.Loader.Events.FILE_LOAD_ERROR, (file: Phaser.Loader.File) => {
      console.error("[BAD CITY] Impossibile caricare asset:", file.key, file.url);
    });
    ["idle", "walk-1", "walk-2", "walk-3", "guard", "punch", "hook", "kick"].forEach((frame) => {
      this.load.image(`hero-${frame}`, `${root}hero-${frame}.png`);
    });
    ["idle", "walk-1", "walk-2", "walk-3", "walk-4", "attack-1", "attack-2", "hit", "knockback", "defeated"].forEach((frame) => {
      this.load.image(`enemy-${frame}`, `${root}enemies/thug-${frame}.png`);
    });
    (["heavy", "agile", "armored"] as const).forEach((kind) => {
      ["idle", "walk-1", "walk-2", "walk-3", "walk-4", "attack-1", "attack-2", "hit", "knockback", "defeated"].forEach((frame) => {
        this.load.image(`enemy-${kind}-${frame}`, `${root}enemies/${kind}-${frame}.png`);
      });
    });
    [1, 2, 3, 4].forEach((frame) => {
      this.load.image(`boss-walk-${frame}`, `${root}bosses/il-sindaco-walk-${frame}.png`);
      this.load.image(`boss-idle-${frame}`, `${root}bosses/il-sindaco-idle-${frame}.png`);
      this.load.image(`boss-attack-${frame}`, `${root}bosses/il-sindaco-attack-${frame}.png`);
    });
    this.load.image("district-neon", `${root}backgrounds/district-neon.jpg`);
    this.load.image("district-port", `${root}backgrounds/district-port.jpg`);
    this.load.image("district-underground", `${root}backgrounds/district-underground.jpg`);
    this.load.image("district-park", `${root}backgrounds/district-park.jpg`);
    // Keep the older image as a fallback until the high-resolution art is added to the branch.
    this.load.image("victory-couple", `${root}special-events/victory-couple.webp`);
    this.load.image("victory-couple-hd", `${root}special-events/victory-couple-hd.png`);
    this.load.image("old-driver-car", `${root}special-events/old-driver-car.webp`);
    this.load.image("old-driver-car-hd", `${root}special-events/old-driver-car-hd.png`);
  }

  create() {
    this.createWorld();
    this.createDistrictScenery(1);
    this.createAnimations();

    this.hero = this.physics.add.sprite(170, GROUND_TOP - 1, "hero-idle") as Phaser.Physics.Arcade.Sprite & { body: Phaser.Physics.Arcade.Body };
    this.hero.setScale(HERO_SCALE * CHARACTER_VISUAL_BOOST).setOrigin(0.5, 1);
    this.hero.setCollideWorldBounds(true);
    this.hero.setBounce(0);
    this.hero.setDragX(900);
    this.hero.body.setSize(
      Math.round(HERO_BODY_WIDTH / CHARACTER_VISUAL_BOOST),
      Math.round(HERO_BODY_HEIGHT / CHARACTER_VISUAL_BOOST),
    );
    // Keep the hero's world-space hitbox and floor contact unchanged as the art grows.
    this.hero.body.setOffset(
      (444 - HERO_BODY_WIDTH / CHARACTER_VISUAL_BOOST) / 2,
      444 - (HERO_BODY_HEIGHT + 16) / CHARACTER_VISUAL_BOOST,
    );
    this.hero.setDepth(20);
    this.hero.play("hero-idle");
    this.heroShadow = this.add.ellipse(this.hero.x, GROUND_TOP + 4, 132, 21, 0x000000, 0.92).setDepth(7).setVisible(false);
    this.hero.setVisible(false);
    this.hero.body.enable = false;

    this.enemies = this.physics.add.group({ runChildUpdate: false });
    this.physics.add.collider(this.hero, this.ground);
    this.physics.add.collider(this.enemies, this.ground);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys({
      leftA: Phaser.Input.Keyboard.KeyCodes.A,
      rightD: Phaser.Input.Keyboard.KeyCodes.D,
      jump: Phaser.Input.Keyboard.KeyCodes.SPACE,
      punch: Phaser.Input.Keyboard.KeyCodes.J,
      kick: Phaser.Input.Keyboard.KeyCodes.K,
      hook: Phaser.Input.Keyboard.KeyCodes.L,
    }) as Record<string, Phaser.Input.Keyboard.Key>;

    this.createHud();
    this.showMenu();
    this.scale.on(Phaser.Scale.Events.RESIZE, this.onResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.onShutdown, this);
  }

  private createWorld() {
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, HEIGHT);
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, HEIGHT);

    // Flat fallback behind the illustrated background. Physics floor stays invisible.
    this.add.rectangle(WORLD_WIDTH / 2, HEIGHT / 2, WORLD_WIDTH, HEIGHT, 0x09080d).setDepth(-40);
    this.ground = this.add.rectangle(WORLD_WIDTH / 2, GROUND_TOP + 48, WORLD_WIDTH, 96, 0x000000, 0);
    this.physics.add.existing(this.ground, true);
  }

  /** Draw a comic fighting floor matched to the district, always at the same
   * physics baseline. This makes the characters visibly stand on a real surface. */

  /** Swaps a full comic-book illustrated backdrop every three waves.
   * Only the background image changes: floor, characters, enemies, boss,
   * score, checkpoint and cloud persistence remain untouched. */
  private createDistrictScenery(wave: number) {
    const district = Math.floor((Math.max(1, wave) - 1) / 3) % 4;
    if (district === this.currentDistrict) return;

    this.currentDistrict = district;
    this.districtLayer?.destroy();
    this.districtOverlay?.destroy();

    const scenes = [
      { key: "district-neon", name: "CENTRO NEON" },
      { key: "district-port", name: "PORTO INDUSTRIALE" },
      { key: "district-underground", name: "SOTTERRANEI" },
      { key: "district-park", name: "PARCO NOTTURNO" },
    ];
    const scene = scenes[district];

    // The source backdrops are ultra-wide panoramas. Crop them to the compact
    // stage aspect ratio before scaling, so details stay crisp instead of being
    // stretched across a 2,600px level.
    const sceneryCenterY = HEIGHT / 2;
    const source = this.textures.get(scene.key).getSourceImage();
    const sourceWidth = source.width;
    const sourceHeight = source.height;
    const stageAspect = WORLD_WIDTH / HEIGHT;
    const sourceAspect = sourceWidth / sourceHeight;
    const cropWidth = sourceAspect > stageAspect ? sourceHeight * stageAspect : sourceWidth;
    const cropHeight = sourceAspect > stageAspect ? sourceHeight : sourceWidth / stageAspect;
    const cropX = (sourceWidth - cropWidth) / 2;
    const cropY = (sourceHeight - cropHeight) / 2;

    this.districtLayer = this.add
      .image(WORLD_WIDTH / 2, sceneryCenterY, scene.key)
      .setCrop(cropX, cropY, cropWidth, cropHeight)
      // Phaser scales the original source frame, so compensate for the cropped area.
      .setScale(WORLD_WIDTH / cropWidth, HEIGHT / cropHeight)
      .setDepth(-30);

    // Very subtle tone layer keeps the characters legible without flattening the artwork.
    this.districtOverlay = this.add
      .rectangle(WORLD_WIDTH / 2, sceneryCenterY, WORLD_WIDTH, HEIGHT, 0x08060c, 0.025)
      .setDepth(-29);
    // All four illustrated backdrops include a complete walkable floor.
    // Never draw a generic overlay over the artwork.
    this.fightPlane?.destroy();
    this.fightPlane = undefined;

    const label = this.add.text(WIDTH / 2, 116, `DISTRETTO ${district + 1} · ${scene.name}`, {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "18px", color: "#ffffff",
      stroke: "#09070b", strokeThickness: 6,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1100).setAlpha(0);
    this.tweens.add({ targets: label, alpha: 1, duration: 250, yoyo: true, hold: 1150, onComplete: () => label.destroy() });
  }

  private createStreetDetails() {
    // Layered street dressing: parked cars, lamps, burning barrels and puddle reflections.
    const drawCar = (x: number, y: number, accent: number) => {
      const glow = this.add.ellipse(x, y + 5, 210, 18, accent, 0.18).setDepth(5);
      const car = this.add.container(x, y).setDepth(8);
      const g = this.add.graphics();
      g.fillStyle(0x08090e, 1).fillRoundedRect(-91, -43, 182, 44, 13);
      g.fillStyle(0x24212a, 1).fillRoundedRect(-78, -64, 130, 37, 13);
      g.fillStyle(0x111a24, 1).fillRoundedRect(-62, -57, 48, 26, 7);
      g.fillStyle(0x111a24, 1).fillRoundedRect(-7, -57, 57, 26, 7);
      g.lineStyle(3, accent, 0.9).strokeRoundedRect(-91, -43, 182, 44, 13);
      g.fillStyle(0xffe6a1, 0.95).fillRoundedRect(76, -31, 12, 8, 3);
      g.fillStyle(0xe32645, 0.95).fillRoundedRect(-88, -31, 10, 8, 3);
      g.fillStyle(0x050508, 1).fillCircle(-54, 2, 17).fillCircle(57, 2, 17);
      g.fillStyle(0x77727a, 1).fillCircle(-54, 2, 8).fillCircle(57, 2, 8);
      car.add(g);
      this.tweens.add({ targets: glow, alpha: { from: 0.13, to: 0.28 }, duration: 1500, yoyo: true, repeat: -1 });
    };

    const lamps = this.add.graphics().setDepth(-3);
    [330, 1060, 1810, 2440].forEach((x, index) => {
      lamps.lineStyle(7, 0x171820, 1).lineBetween(x, 115, x, GROUND_TOP - 6);
      lamps.lineStyle(5, 0x171820, 1).lineBetween(x - 2, 120, x + 64, 120);
      lamps.fillStyle(index % 2 === 0 ? 0xffc45b : 0x65c9e8, 0.88).fillRoundedRect(x + 43, 116, 22, 8, 3);
      const light = this.add.ellipse(x + 54, 126, 118, 22, index % 2 === 0 ? 0xffb84b : 0x5ab8e8, 0.10).setDepth(-2);
      this.tweens.add({ targets: light, alpha: { from: 0.06, to: 0.16 }, duration: 1800 + index * 190, yoyo: true, repeat: -1 });
    });

    drawCar(735, GROUND_TOP - 9, 0xd8274b);
    drawCar(2050, GROUND_TOP - 8, 0x20b8c5);

    [520, 1545, 2310].forEach((x, index) => {
      const barrel = this.add.graphics().setDepth(9);
      barrel.fillStyle(0x17151a, 1).fillRoundedRect(x - 16, GROUND_TOP - 56, 32, 54, 6);
      barrel.lineStyle(2, 0x78404a, 1).strokeRoundedRect(x - 16, GROUND_TOP - 56, 32, 54, 6);
      barrel.lineStyle(2, 0x4c343c, 1).lineBetween(x - 14, GROUND_TOP - 41, x + 14, GROUND_TOP - 41);
      const flame = this.add.ellipse(x, GROUND_TOP - 62, 19, 34, 0xff592c, 0.82).setDepth(10);
      const core = this.add.ellipse(x, GROUND_TOP - 58, 8, 20, 0xffd05a, 0.9).setDepth(11);
      this.tweens.add({ targets: flame, scaleX: { from: 0.75, to: 1.18 }, scaleY: { from: 0.86, to: 1.18 }, alpha: { from: 0.7, to: 0.95 }, duration: 390 + index * 60, yoyo: true, repeat: -1 });
      this.tweens.add({ targets: core, scaleY: { from: 0.8, to: 1.2 }, duration: 280 + index * 50, yoyo: true, repeat: -1 });
    });

    const puddles = this.add.graphics().setDepth(6);
    [[190, 492, 115], [930, 500, 148], [1390, 486, 92], [2180, 497, 160]].forEach(([x, y, width], index) => {
      puddles.fillStyle(index % 2 === 0 ? 0x9e2342 : 0x157b90, 0.16).fillEllipse(x, y, width, 11);
      puddles.lineStyle(2, index % 2 === 0 ? 0xe83e5c : 0x36b8c5, 0.20).strokeEllipse(x, y, width, 11);
    });

    const posters = this.add.graphics().setDepth(-4);
    [410, 1285, 2145].forEach((x, index) => {
      posters.fillStyle(0x130e15, 0.95).fillRoundedRect(x, 258, 52, 72, 2);
      posters.lineStyle(2, index % 2 === 0 ? 0xff3756 : 0x24b9c9, 0.9).strokeRoundedRect(x, 258, 52, 72, 2);
      posters.fillStyle(index % 2 === 0 ? 0xb51d37 : 0x176b83, 0.75).fillRect(x + 8, 269, 36, 8);
      posters.fillStyle(0xe5d6cd, 0.65).fillRect(x + 8, 284, 34, 3);
      posters.fillRect(x + 8, 292, 26, 3);
      posters.fillRect(x + 8, 300, 30, 3);
    });
  }

  private createAnimations() {
    this.anims.create({ key: "hero-idle", frames: [{ key: "hero-idle" }], frameRate: 1, repeat: -1 });
    this.anims.create({ key: "hero-walk", frames: ["hero-walk-1", "hero-walk-2", "hero-walk-3", "hero-walk-2"].map((key) => ({ key })), frameRate: 9, repeat: -1 });
    this.anims.create({ key: "hero-punch", frames: [{ key: "hero-punch" }], frameRate: 1, repeat: 0 });
    this.anims.create({ key: "hero-hook", frames: [{ key: "hero-hook" }], frameRate: 1, repeat: 0 });
    this.anims.create({ key: "hero-kick", frames: [{ key: "hero-kick" }], frameRate: 1, repeat: 0 });
    this.anims.create({ key: "hero-guard", frames: [{ key: "hero-guard" }], frameRate: 1, repeat: -1 });
    // Keep enemy idle poses steady; the walk cycle runs only while the enemy is moving.
    this.anims.create({
      key: "enemy-idle",
      frames: [{ key: "enemy-idle" }],
      frameRate: 1,
      repeat: -1,
    });
    this.anims.create({
      key: "enemy-walk",
      frames: [1, 2, 3, 4].map((frame) => ({ key: `enemy-walk-${frame}` })),
      frameRate: 9,
      repeat: -1,
    });
    this.anims.create({ key: "enemy-attack", frames: [{ key: "enemy-attack-1" }, { key: "enemy-attack-2" }], frameRate: 9, repeat: 0 });
    this.anims.create({ key: "enemy-hit", frames: [{ key: "enemy-hit" }], frameRate: 1, repeat: 0 });
    this.anims.create({ key: "enemy-fall", frames: [{ key: "enemy-knockback" }, { key: "enemy-defeated" }], frameRate: 4, repeat: 0 });

    (["heavy", "agile", "armored"] as const).forEach((kind) => {
      this.anims.create({
        key: `enemy-${kind}-idle`,
        frames: [{ key: `enemy-${kind}-idle` }],
        frameRate: 1,
        repeat: -1,
      });
      this.anims.create({
        key: `enemy-${kind}-walk`,
        frames: [1, 2, 3, 4].map((frame) => ({ key: `enemy-${kind}-walk-${frame}` })),
        frameRate: 9,
        repeat: -1,
      });
      this.anims.create({
        key: `enemy-${kind}-attack`,
        frames: [{ key: `enemy-${kind}-attack-1` }, { key: `enemy-${kind}-attack-2` }],
        frameRate: kind === "agile" ? 13 : kind === "heavy" ? 6 : 8,
        repeat: 0,
      });
      this.anims.create({ key: `enemy-${kind}-hit`, frames: [{ key: `enemy-${kind}-hit` }], frameRate: 1, repeat: 0 });
      this.anims.create({
        key: `enemy-${kind}-fall`,
        frames: [{ key: `enemy-${kind}-knockback` }, { key: `enemy-${kind}-defeated` }],
        frameRate: 4,
        repeat: 0,
      });
    });
    this.anims.create({
      key: "boss-walk",
      frames: [1, 2, 3, 4].map((frame) => ({ key: `boss-walk-${frame}` })),
      frameRate: 9,
      repeat: -1,
    });
    // Match the standard enemy idle behavior: one steady frame, not a breathing loop.
    this.anims.create({
      key: "boss-idle",
      frames: [{ key: "boss-idle-1" }],
      frameRate: 1,
      repeat: -1,
    });
    this.anims.create({
      key: "boss-charge",
      frames: [1, 2, 3, 4].map((frame) => ({ key: `boss-walk-${frame}` })),
      frameRate: 12,
      repeat: -1,
    });
    this.anims.create({
      key: "boss-attack",
      frames: [1, 2, 3, 4].map((frame) => ({ key: `boss-attack-${frame}` })),
      frameRate: 8,
      repeat: 0,
    });
    this.anims.create({
      key: "boss-hit",
      frames: [{ key: "boss-idle-3" }],
      frameRate: 1,
      repeat: 0,
    });
  }

  private enemyAnimationKey(enemy: EnemySprite, action: "idle" | "walk" | "attack" | "hit" | "fall"): string | null {
    if (enemy.kind === "boss") {
      if (action === "fall") return null;
      return `boss-${action}`;
    }
    return enemy.kind === "thug" ? `enemy-${action}` : `enemy-${enemy.kind}-${action}`;
  }

  private playEnemyAnimation(enemy: EnemySprite, action: "idle" | "walk" | "attack" | "hit" | "fall", ignoreIfPlaying = false) {
    const key = this.enemyAnimationKey(enemy, action);
    if (key) enemy.play(key, ignoreIfPlaying);
  }

  // Smooth locomotion so enemies accelerate, brake and turn like the player instead of snapping.
  private moveEnemySmoothly(enemy: EnemySprite, targetVelocityX: number, targetAngle: number, delta: number) {
    const frameMs = Phaser.Math.Clamp(delta, 1, 40);
    const blend = 1 - Math.exp(-frameMs / 70);
    enemy.setVelocityX(Phaser.Math.Linear(enemy.body.velocity.x, targetVelocityX, blend));
    enemy.setAngle(Phaser.Math.Linear(enemy.angle, targetAngle, blend));
  }

  private createHud() {
    this.hudGraphics = this.add.graphics().setScrollFactor(0).setDepth(1000);
    this.scoreText = this.add.text(22, 16, "PUNTI 000000", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "17px", color: "#ffffff", stroke: "#090609", strokeThickness: 4,
    }).setScrollFactor(0).setDepth(1001);
    this.waveText = this.add.text(WIDTH / 2, 17, "WAVE 01", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "17px", color: "#ffd43b", stroke: "#090609", strokeThickness: 4,
    }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(1001);
    this.bestText = this.add.text(WIDTH - 22, 17, `RECORD ${this.bestScore.toString().padStart(6, "0")}`, {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "11px", color: "#d2c7ca", stroke: "#090609", strokeThickness: 3,
    }).setOrigin(1, 0).setScrollFactor(0).setDepth(1001);
    this.statusText = this.add.text(WIDTH - 22, HEIGHT - 18, "SALVATAGGIO IN ATTESA", {
      fontFamily: "Arial, sans-serif", fontSize: "10px", color: "#c2b5b8", stroke: "#090609", strokeThickness: 3,
    }).setOrigin(1, 1).setScrollFactor(0).setDepth(1001);
    this.bossLabel = this.add.text(WIDTH / 2, HEIGHT - 62, "IL SINDACO · FASE 1", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", color: "#ff5968", stroke: "#090609", strokeThickness: 4,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002).setVisible(false);
    this.bossBar = this.add.graphics().setScrollFactor(0).setDepth(1002);
    this.comboText = this.add.text(WIDTH / 2, 64, "", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "22px", color: "#ffd43b", stroke: "#17070b", strokeThickness: 6,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003).setVisible(false);
    this.specialLabel = this.add.text(22, 67, "GANCIO SPECIALE  0%", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "9px", color: "#e8c8d0", stroke: "#090609", strokeThickness: 3,
    }).setScrollFactor(0).setDepth(1001);
    this.healthText = this.add.text(263, 46, "", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "10px", color: "#c9f8d9", stroke: "#090609", strokeThickness: 3,
    }).setScrollFactor(0).setDepth(1001);
    this.bossWarningBack = this.add.rectangle(WIDTH / 2, 112, 330, 32, 0x300913, 0.94)
      .setStrokeStyle(2, 0xff4058, 0.95).setScrollFactor(0).setDepth(1004).setVisible(false);
    this.bossWarningText = this.add.text(WIDTH / 2, 112, "", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "13px", color: "#fff0ee", stroke: "#16060a", strokeThickness: 4,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1005).setVisible(false);
    this.updateHud();
  }

  private updateHud() {
    if (!this.hudGraphics) return;
    this.scoreText?.setText(`PUNTI ${Math.max(0, this.score).toString().padStart(6, "0")}`);
    this.waveText?.setText(`WAVE ${this.wave.toString().padStart(2, "0")}`);
    this.bestText?.setText(`RECORD ${this.bestScore.toString().padStart(6, "0")}`);
    this.hudGraphics.clear();
    this.hudGraphics.fillStyle(0x170b10, 0.86).fillRoundedRect(18, 42, 236, 22, 4);
    this.hudGraphics.lineStyle(1, 0x6f3a43, 0.9).strokeRoundedRect(18, 42, 236, 22, 4);
    this.hudGraphics.fillStyle(0x6e1927, 1).fillRoundedRect(22, 47, 220, 12, 3);
    const healthRatio = Phaser.Math.Clamp(this.health / PLAYER_MAX_HEALTH, 0, 1);
    this.hudGraphics.fillStyle(this.health > PLAYER_MAX_HEALTH * 0.35 ? 0x39c477 : 0xf04c54, 1).fillRoundedRect(22, 47, Math.max(0, 220 * healthRatio), 12, 3);
    this.healthText?.setText(`${Math.ceil(this.health)}/${PLAYER_MAX_HEALTH}`);
    const chargeReady = this.specialCharge >= 100;
    this.hudGraphics.fillStyle(0x09070c, 0.96).fillRoundedRect(16, 84, 252, 29, 7);
    this.hudGraphics.lineStyle(2, chargeReady ? 0xffd84a : 0x8a354d, 0.98).strokeRoundedRect(16, 84, 252, 29, 7);
    this.hudGraphics.fillStyle(0x29101d, 1).fillRoundedRect(22, 96, 238, 10, 4);
    if (chargeReady) this.hudGraphics.fillStyle(0xffc928, 0.18).fillRoundedRect(20, 92, 242, 18, 6);
    this.hudGraphics.fillStyle(chargeReady ? 0xffdf53 : 0xe63c68, 1).fillRoundedRect(24, 98, Math.max(0, 234 * (this.specialCharge / 100)), 6, 3);
    for (let segment = 1; segment < 10; segment += 1) this.hudGraphics.lineStyle(1, 0x160b12, 0.95).lineBetween(24 + segment * 23.4, 97, 24 + segment * 23.4, 105);
    this.specialLabel?.setText(chargeReady ? "GANCIO SPECIALE  ·  PRONTO!  [L]" : `GANCIO SPECIALE  ${Math.round(this.specialCharge)}%`).setColor(chargeReady ? "#ffe36a" : "#f4d5df").setFontSize(chargeReady ? "10px" : "9px");

    const boss = this.enemies?.getChildren().find((child) => child.active && (child as EnemySprite).kind === "boss") as EnemySprite | undefined;
    this.bossBar.clear();
    this.bossLabel?.setVisible(Boolean(boss));
    if (boss) {
      this.bossLabel.setText(boss.phaseTwo ? "IL SINDACO · FASE FURIOSA" : "IL SINDACO · BOSS DI FINE LIVELLO");
      this.bossBar.fillStyle(0x1b0c11, 0.94).fillRoundedRect(WIDTH / 2 - 210, HEIGHT - 42, 420, 15, 5);
      this.bossBar.lineStyle(1, 0x9b3449, 0.9).strokeRoundedRect(WIDTH / 2 - 210, HEIGHT - 42, 420, 15, 5);
      this.bossBar.fillStyle(boss.phaseTwo ? 0xff7438 : 0xe21d39, 1).fillRoundedRect(WIDTH / 2 - 207, HEIGHT - 39, 414 * Math.max(0, boss.hp / boss.maxHp), 9, 3);
    }
  }

  private onResize() {
    // Phaser's FIT scale manager handles the canvas. HUD elements remain fixed to the game viewport.
    this.updateHud();
  }

  private showMenu() {
    this.hideBossWarning();
    this.started = false;
    this.ended = false;
    this.hero.setVisible(false);
    this.heroShadow?.setVisible(false);
    this.hero.body.enable = false;
    this.cameras.main.stopFollow();
    this.cameras.main.scrollX = 0;
    this.cameras.main.scrollY = 0;
    const overlay = this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0x030204, 0.76).setScrollFactor(0).setDepth(500);
    const title = this.add.text(WIDTH / 2, 130, "BAD CITY", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "58px", color: "#ffffff", stroke: "#7d0f1f", strokeThickness: 8,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(501);
    const subtitle = this.add.text(WIDTH / 2, 181, "UNA CITTÀ FUORI CONTROLLO. SOPRAVVIVI ALLE STRADE.", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", color: "#ffd43b", letterSpacing: 1,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(501);
    const hints = this.add.text(WIDTH / 2, 225, "A / D O FRECCE  ·  SPAZIO SALTO  ·  J PUGNO  ·  K CALCIO  ·  L GANCIO SPECIALE", {
      fontFamily: "Arial, sans-serif", fontSize: "12px", color: "#dfd4d7",
    }).setOrigin(0.5).setScrollFactor(0).setDepth(501);

    const menuObjects: Phaser.GameObjects.GameObject[] = [overlay, title, subtitle, hints];
    let menuUsed = false;
    const startAt = (wave: number, resumeCheckpoint = false) => {
      if (menuUsed) return;
      menuUsed = true;
      this.input.keyboard?.off("keydown-ENTER", onMenuEnter);
      menuObjects.forEach((item) => item.destroy());
      this.startRun(wave, resumeCheckpoint);
    };
    const onMenuEnter = () => startAt(
      this.checkpointWave > 1 ? this.checkpointWave : 1,
      this.checkpointWave > 1,
    );
    const makeButton = (y: number, label: string, action: () => void, primary = false) => {
      const background = this.add.rectangle(WIDTH / 2, y, 250, 48, primary ? 0xe51830 : 0x211619)
        .setStrokeStyle(2, primary ? 0xff4659 : 0x694047).setScrollFactor(0).setDepth(501).setInteractive({ useHandCursor: true });
      const text = this.add.text(WIDTH / 2, y, label, {
        fontFamily: "Arial Black, Arial, sans-serif", fontSize: "13px", color: primary ? "#ffffff" : "#ffe26a",
      }).setOrigin(0.5).setScrollFactor(0).setDepth(502);
      background.on("pointerover", () => background.setFillStyle(primary ? 0xff293f : 0x382026));
      background.on("pointerout", () => background.setFillStyle(primary ? 0xe51830 : 0x211619));
      background.on("pointerdown", action);
      menuObjects.push(background, text);
    };

    if (this.checkpointWave > 1) {
      makeButton(300, `CONTINUA — WAVE ${this.checkpointWave}`, () => startAt(this.checkpointWave, true), true);
      makeButton(365, "NUOVA PARTITA", () => startAt(1, false));
    } else {
      makeButton(320, "INIZIA BAD CITY", () => startAt(1), true);
    }
    this.input.keyboard?.once("keydown-ENTER", onMenuEnter);
  }

  private startRun(startWave: number, resumeCheckpoint = false) {
    this.hideBossWarning();
    this.trafficCar?.destroy();
    this.trafficCar = undefined;
    this.trafficWheels.forEach((wheel) => wheel.destroy());
    this.trafficWheels = [];
    this.trafficWheelAngle = 0;
    this.trafficStreakNextAt = 0;
    this.trafficWarning?.destroy(true);
    this.trafficWarning = undefined;
    this.victoryGirl?.destroy();
    this.victoryGirl = undefined;
    this.victoryOverlay?.destroy(true);
    this.victoryOverlay = undefined;
    this.trafficKills = 0;
    this.trafficThreshold = 6;
    this.trafficPending = false;
    this.trafficHitHero = false;
    this.trafficSmokeNextAt = 0;
    this.trafficCarEndX = 0;
    this.heroKnockedDownUntil = 0;
    this.hero.setAngle(0);
    this.celebrationActive = false;
    this.started = true;
    this.ended = false;
    this.transitioning = false;
    // Continue restores the score stored at the last checkpoint. A new game starts at zero.
    this.score = resumeCheckpoint ? this.checkpointScore : 0;
    this.checkpointScore = this.score;
    this.kills = 0;
    this.health = PLAYER_MAX_HEALTH;
    this.wave = Math.max(1, startWave);
    this.remainingToSpawn = 0;
    this.nextSpawnAt = 0;
    this.bossPending = false;
    this.bossSpawned = false;
    this.playerInvulnerableUntil = 0;
    this.nextPlayerAttackAt = 0;
    this.attackLockedUntil = 0;
    this.comboCount = 0;
    this.comboExpiresAt = 0;
    this.specialCharge = 0;
    this.comboText?.setVisible(false);
    this.hero.setPosition(170, GROUND_TOP - 1).setVelocity(0, 0).setAlpha(1).setVisible(true);
    this.heroShadow?.setPosition(170, GROUND_TOP + 4).setVisible(true);
    this.hero.clearTint();
    this.hero.body.enable = true;
    this.hero.play("hero-idle", true);
    this.enemies.getChildren().forEach((child) => {
      const oldEnemy = child as EnemySprite;
      oldEnemy.shadow?.destroy();
      oldEnemy.healthBar?.destroy();
      oldEnemy.alert?.destroy();
    });
    this.enemies.clear(true, true);
    this.cameras.main.startFollow(this.hero, true, 0.08, 0.08);
    this.reportSave("PARTITA IN CORSO");
    this.beginWave(this.wave);
  }

  private beginWave(wave: number) {
    this.wave = wave;
    this.createDistrictScenery(wave);
    this.checkpointWave = wave;
    this.checkpointScore = this.score;
    this.bestWave = Math.max(this.bestWave, wave);
    this.remainingToSpawn = Math.min(7, 2 + wave);
    this.bossPending = wave % 3 === 0;
    this.bossSpawned = false;
    this.nextSpawnAt = this.time.now + 900;
    this.transitioning = false;
    this.updateHud();
    void this.saveProgress("CHECKPOINT SALVATO");
  }

  private spawnEnemy(kind: EnemyKind) {
    const playerX = this.hero.x;
    const spawnOnLeft = playerX > WORLD_WIDTH - 420 || (playerX > 420 && Math.random() > 0.5);
    const rawX = spawnOnLeft ? playerX - Phaser.Math.Between(310, 420) : playerX + Phaser.Math.Between(310, 420);
    const spawnX = Phaser.Math.Clamp(rawX, 55, WORLD_WIDTH - 55);
    const boss = kind === "boss";
    const texture = boss ? "boss-idle-1" : kind === "thug" ? "enemy-idle" : `enemy-${kind}-idle`;
    const enemy = this.physics.add.sprite(spawnX, GROUND_TOP - 1, texture) as EnemySprite;
    const maxHp = boss ? 54 + this.wave * 5 : kind === "heavy" ? 8 + Math.floor(this.wave / 4) : kind === "armored" ? 6 + Math.floor(this.wave / 5) : 3 + Math.floor(this.wave / 6);
    enemy.kind = kind;
    enemy.hp = maxHp;
    enemy.maxHp = maxHp;
    enemy.nextAttackAt = this.time.now + (boss ? 1650 : Phaser.Math.Between(850, 1350));
    enemy.speed = boss ? 74 + Math.min(34, this.wave * 1.4) : kind === "heavy" ? 76 + Math.min(18, this.wave) : kind === "armored" ? 91 + Math.min(18, this.wave) : kind === "agile" ? 98 + Math.min(14, this.wave * 0.6) : 108 + Math.min(28, this.wave * 1.2);
    enemy.motionOffset = Phaser.Math.Between(0, 1000);
    enemy.state = "approach";
    enemy.stateUntil = 0;
    enemy.attackStyle = "strike";
    enemy.attackHit = false;
    enemy.bossAttackCount = 0;
    enemy.phaseTwo = false;
    enemy.setOrigin(0.5, 1);
    const baseScale = boss ? 0.43 : kind === "heavy" ? 0.34 : kind === "agile" ? 0.25 : kind === "armored" ? 0.30 : 0.29;
    const visualBoost = boss ? BOSS_VISUAL_BOOST : ENEMY_VISUAL_BOOST;
    enemy.setScale(baseScale * visualBoost);
    enemy.setCollideWorldBounds(true);
    enemy.setDepth(18);
    if (boss) {
      // Keep the same Arcade Sprite for rendering and physics, as with every other enemy.
      // The visible animation frames are 627x627; scale the body dimensions to preserve
      // the previous boss collision footprint while rendering at the original visual size.
      const bossBodyWidth = 223;
      const bossBodyHeight = 339;
      enemy.body.setSize(
        Math.round(bossBodyWidth / BOSS_VISUAL_BOOST),
        Math.round(bossBodyHeight / BOSS_VISUAL_BOOST),
      );
      enemy.body.setOffset(
        (627 - bossBodyWidth / BOSS_VISUAL_BOOST) / 2,
        627 - (bossBodyHeight + 12) / BOSS_VISUAL_BOOST,
      );
      enemy.clearTint();
      this.playEnemyAnimation(enemy, "idle", true);
    } else {
      enemy.body.setSize(
        Math.round(158 / ENEMY_VISUAL_BOOST),
        Math.round(318 / ENEMY_VISUAL_BOOST),
      );
      // Keep each enemy's world-space hitbox unchanged as its sprite grows.
      const visualDrop = kind === "heavy" ? 15 : kind === "agile" ? 20 : 17;
      enemy.body.setOffset(
        (438 - 158 / ENEMY_VISUAL_BOOST) / 2,
        438 - (318 + visualDrop) / ENEMY_VISUAL_BOOST,
      );
      this.playEnemyAnimation(enemy, "walk", true);
    }
    const shadowWidth = boss ? 300 : kind === "heavy" ? 184 : kind === "agile" ? 148 : kind === "armored" ? 162 : 164;
    const shadowHeight = boss ? 32 : kind === "heavy" ? 26 : 23;
    enemy.shadow = this.add.ellipse(spawnX, GROUND_TOP - 7, shadowWidth, shadowHeight, 0x000000, 0.90).setDepth(7);
    enemy.healthBar = this.add.graphics().setDepth(42);
    enemy.once(Phaser.GameObjects.Events.DESTROY, () => this.clearEnemyAlert(enemy));
    if (boss) {
      const aura = this.add.ellipse(spawnX, GROUND_TOP - 106, 250, 300, 0xe21d39, 0.09).setDepth(16);
      this.tweens.add({ targets: aura, alpha: { from: 0.04, to: 0.17 }, scaleX: { from: 0.9, to: 1.1 }, duration: 580, yoyo: true, repeat: -1 });
      enemy.once(Phaser.GameObjects.Events.DESTROY, () => {
        aura.destroy();
      });
      this.cameras.main.shake(420, 0.008);
      this.hideBossWarning();
      const warning = this.add.text(WIDTH / 2, 138, "⚠  IL SINDACO È ARRIVATO  ⚠", {
        fontFamily: "Arial Black, Arial, sans-serif", fontSize: "22px", color: "#ff4057", stroke: "#16060b", strokeThickness: 7,
      }).setOrigin(0.5).setScrollFactor(0).setDepth(1200);
      this.tweens.add({ targets: warning, alpha: 0, y: 112, duration: 1800, onComplete: () => warning.destroy() });
      this.showCombatText(spawnX, GROUND_TOP - 300, "IL SINDACO", "#ff6a78", 22);
    }
    this.enemies.add(enemy);
  }


  private clearEnemyAlert(enemy: EnemySprite) {
    const alert = enemy.alert;
    enemy.alert = undefined;
    if (alert?.active) alert.destroy();
    if (enemy.kind === "boss") this.hideBossWarning();
  }

  /** A single fixed HUD warning replaces the old stream of world-space CARICA!/SALTA! popups. */
  private showBossWarning(message: string) {
    if (!this.bossWarningBack || !this.bossWarningText) return;
    this.bossWarningText.setText(message).setVisible(true).setAlpha(1).setScale(1);
    this.bossWarningBack.setVisible(true).setAlpha(1).setScale(1);
    if (this.bossWarningBack) this.tweens.killTweensOf(this.bossWarningBack);
    if (this.bossWarningText) this.tweens.killTweensOf(this.bossWarningText);
    this.tweens.add({
      targets: [this.bossWarningBack, this.bossWarningText],
      scaleX: { from: 0.96, to: 1 },
      duration: 110,
      ease: "Back.Out",
    });
  }

  private hideBossWarning() {
    if (this.bossWarningBack) this.tweens.killTweensOf(this.bossWarningBack);
    if (this.bossWarningText) this.tweens.killTweensOf(this.bossWarningText);
    this.bossWarningBack?.setVisible(false).setAlpha(0);
    this.bossWarningText?.setVisible(false).setAlpha(0).setText("");
  }

  private showCombatText(x: number, y: number, text: string, color = "#ffd43b", size = 17) {
    const popup = this.add.text(x, y, text, {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: `${size}px`, color,
      stroke: "#13070b", strokeThickness: 4,
    }).setOrigin(0.5).setDepth(80);
    this.tweens.add({ targets: popup, y: y - 42, alpha: 0, scale: 1.18, duration: 620, ease: "Cubic.Out", onComplete: () => popup.destroy() });
  }

  private createImpact(x: number, y: number, color: number, strong = false) {
    const burst = this.add.graphics().setDepth(52);
    burst.lineStyle(strong ? 5 : 3, 0xffffff, 0.96);
    const rays = strong ? 12 : 8;
    const inner = strong ? 13 : 8;
    const outer = strong ? 38 : 25;
    for (let ray = 0; ray < rays; ray += 1) {
      const angle = (Math.PI * 2 * ray) / rays;
      burst.lineBetween(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner, x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
    }
    burst.lineStyle(strong ? 7 : 4, color, 0.95).strokeCircle(x, y, strong ? 18 : 12);
    this.tweens.add({ targets: burst, alpha: 0, scale: strong ? 1.9 : 1.5, duration: strong ? 260 : 175, onComplete: () => burst.destroy() });
  }

  private registerCombo(time: number) {
    if (time > this.comboExpiresAt) this.comboCount = 0;
    this.comboCount += 1;
    this.comboExpiresAt = time + 1650;
    if (this.comboText) {
      this.comboText.setText(this.comboCount > 1 ? `COMBO x${this.comboCount}` : "HIT!").setVisible(true).setScale(1.25);
      this.tweens.killTweensOf(this.comboText);
      this.tweens.add({ targets: this.comboText, scale: 1, duration: 130, ease: "Back.Out" });
      this.time.delayedCall(1700, () => {
        if (this.comboText && this.time.now >= this.comboExpiresAt) {
          this.comboCount = 0;
          this.comboText.setVisible(false);
        }
      });
    }
    this.specialCharge = Math.min(100, this.specialCharge + 13);
  }

  private attack(type: "punch" | "kick" | "hook", time: number) {
    if (time < this.nextPlayerAttackAt || this.ended) return;
    const special = type === "hook" && this.specialCharge >= 100;
    const cooldown = special ? 720 : type === "punch" ? 330 : 560;
    this.nextPlayerAttackAt = time + cooldown;
    this.attackLockedUntil = time + (special ? 480 : type === "punch" ? 220 : 330);
    this.hero.setVelocityX(0);
    this.hero.play(type === "punch" ? "hero-punch" : type === "kick" ? "hero-kick" : "hero-hook", true);
    const facing = this.hero.flipX ? -1 : 1;
    const range = special ? 236 : type === "kick" ? 126 : type === "hook" ? 112 : 92;
    const damage = special ? 6 : type === "kick" ? 3 : type === "hook" ? 2 : 1;
    if (special) {
      this.specialCharge = 0;
      this.cameras.main.shake(210, 0.006);
      this.showCombatText(this.hero.x + facing * 90, this.hero.y - 150, "GANCIO SPECIALE!", "#ffde58", 22);
    }
    const hitCenter = this.hero.x + facing * (range / 2 + 15);
    const flash = this.add.ellipse(hitCenter, this.hero.y - 42, range, special ? 100 : type === "kick" ? 58 : 42, special ? 0xffd84a : type === "kick" ? 0xffc833 : 0xff354b, special ? 0.32 : 0.38)
      .setStrokeStyle(special ? 5 : 3, special ? 0xffffff : type === "kick" ? 0xffe26b : 0xff6a78, 0.9).setDepth(30);
    this.tweens.add({ targets: flash, alpha: 0, scaleX: 1.32, scaleY: special ? 1.6 : 1.2, duration: special ? 260 : 170, onComplete: () => flash.destroy() });

    let hitCount = 0;
    this.enemies.getChildren().forEach((child) => {
      const enemy = child as EnemySprite;
      if (!enemy.active || enemy.state === "defeated") return;
      const dx = (enemy.x - this.hero.x) * facing;
      const dy = Math.abs(enemy.y - this.hero.y);
      if (dx > 10 && dx < range && dy < (special ? 120 : 92)) {
        this.damageEnemy(enemy, damage);
        hitCount += 1;
      }
    });
    if (special && hitCount > 0) this.showCombatText(this.hero.x, this.hero.y - 190, `${hitCount} NEMICI COLPITI`, "#ffb44d", 13);
  }

  private damageEnemy(enemy: EnemySprite, amount: number) {
    if (!enemy.active || enemy.state === "defeated") return;
    enemy.hp -= amount;
    this.clearEnemyAlert(enemy);
    enemy.state = "hit";
    enemy.stateUntil = this.time.now + 245;
    const knockDirection = Math.sign(enemy.x - this.hero.x) || 1;
    enemy.setTint(0xffe6dc);
    this.playEnemyAnimation(enemy, "hit", true);
    this.tweens.add({
      targets: enemy,
      x: enemy.x + knockDirection * (enemy.kind === "boss" ? 9 : 15),
      angle: knockDirection * (enemy.kind === "boss" ? 3 : 4),
      duration: 75,
      yoyo: true,
      repeat: 1,
    });
    this.time.delayedCall(150, () => {
      if (!enemy.active || enemy.state === "defeated") return;
      enemy.clearTint();
    });
    enemy.setVelocity(knockDirection * 175, -45);
    this.registerCombo(this.time.now);
    this.createImpact(enemy.x - knockDirection * 12, enemy.y - enemy.displayHeight * 0.62, enemy.kind === "boss" ? 0xff3858 : 0xffc54d, enemy.kind === "boss");
    this.showCombatText(enemy.x, enemy.y - enemy.displayHeight * 0.72, amount >= 5 ? `-${amount} CRITICO` : `-${amount}`, amount >= 5 ? "#ffd45e" : "#ffffff", 13);
    enemy.healthBar.clear();
    if (enemy.hp > 0) {
      this.cameras.main.shake(75, 0.0025);
      return;
    }

    const boss = enemy.kind === "boss";
    if (!boss) {
      this.trafficKills += 1;
      if (this.trafficKills >= this.trafficThreshold) this.trafficPending = true;
    }
    const basePoints = boss ? 1800 : enemy.kind === "heavy" || enemy.kind === "armored" ? 220 : enemy.kind === "agile" ? 160 : 120;
    const comboBonus = Math.max(0, this.comboCount - 1) * 15;
    const points = basePoints + comboBonus;
    this.score += points;
    this.kills += 1;
    this.totalKills += 1;
    this.bestScore = Math.max(this.bestScore, this.score);
    this.specialCharge = Math.min(100, this.specialCharge + (boss ? 25 : 17));
    enemy.state = "defeated";
    enemy.body.enable = false;
    enemy.setVelocity(knockDirection * (boss ? 120 : 135), boss ? -145 : -85);
    this.createBloodSplat(enemy.x - knockDirection * 12, enemy.y - enemy.displayHeight * 0.5, boss ? 1.25 : 0.9, enemy.depth + 1);
    if (boss) {
      enemy.anims.stop();
      enemy.setTexture("boss-idle-3");
      this.tweens.killTweensOf(enemy);
      enemy.setTint(0xffddd2);
      this.cameras.main.shake(520, 0.012);
      this.showCombatText(enemy.x, enemy.y - enemy.displayHeight * 0.86, "IL SINDACO È CADUTO!", "#ffe05c", 22);
    } else {
      this.playEnemyAnimation(enemy, "fall", true);
    }
    enemy.shadow.setAlpha(0.18);
    enemy.healthBar.destroy();
    this.clearEnemyAlert(enemy);
    if (boss) {
      this.startVictoryCelebration();
      this.tweens.add({
        targets: enemy,
        alpha: 0,
        angle: knockDirection * 22,
        scaleX: enemy.scaleX * 0.78,
        scaleY: enemy.scaleY * 0.9,
        duration: 480,
        ease: "Quad.easeIn",
        onComplete: () => {
          enemy.shadow.destroy();
          enemy.destroy();
        },
      });
    } else {
      this.tweens.add({
        targets: enemy,
        alpha: 0,
        angle: knockDirection * 18,
        scaleX: enemy.scaleX * 0.8,
        duration: 430,
        onComplete: () => {
          enemy.shadow.destroy();
          enemy.destroy();
        },
      });
    }
    this.showCombatText(enemy.x, enemy.y - enemy.displayHeight * 0.78, `+${points}`, "#ffe05c", 18);
    this.updateHud();
  }

  private damagePlayer(amount: number, time: number) {
    if (time < this.playerInvulnerableUntil || this.ended) return;
    this.health = Math.max(0, this.health - amount);
    this.playerInvulnerableUntil = time + 900;
    this.hero.setTint(0xff6a70);
    this.time.delayedCall(160, () => { if (this.hero.active) this.hero.clearTint(); });
    this.createImpact(this.hero.x, this.hero.y - 76, 0xff3150, true);
    this.showCombatText(this.hero.x, this.hero.y - 150, `-${amount} VITA`, "#ff7585", 15);
    this.cameras.main.shake(145, 0.0045);
    this.updateHud();
    if (this.health <= 0) this.endRun();
  }

  private createBloodSplat(x: number, y: number, scale: number, depth: number) {
    // Layered hand-inked splatter: uneven pools, teardrop spray and thin streaks.
    // Avoid the previous sharp radial star, which read as a neon explosion.
    const ink = this.add.graphics().setPosition(x, y).setDepth(depth).setScale(scale, scale);
    const blobs = [
      { x: 0, y: 0, w: 42, h: 26, r: -0.18 },
      { x: -18, y: -7, w: 25, h: 18, r: 0.35 },
      { x: 19, y: -5, w: 29, h: 17, r: -0.5 },
      { x: 8, y: 11, w: 22, h: 13, r: 0.2 },
      { x: -30, y: 8, w: 15, h: 10, r: -0.7 },
      { x: 34, y: 8, w: 13, h: 9, r: 0.45 },
    ];
    ink.fillStyle(0x25030c, 0.96);
    blobs.forEach((b) => ink.fillEllipse(b.x + 2, b.y + 2, b.w + 5, b.h + 5));
    ink.fillStyle(0x850d22, 0.98);
    blobs.forEach((b) => ink.fillEllipse(b.x, b.y, b.w, b.h));
    ink.fillStyle(0xc81735, 0.98);
    ink.fillEllipse(-2, -3, 32, 18);
    ink.fillStyle(0xf13b4c, 0.82);
    ink.fillEllipse(-8, -7, 13, 6);

    // Fine, tapered spray marks with irregular lengths and directions.
    for (let i = 0; i < 13; i++) {
      const angle = Phaser.Math.FloatBetween(-Math.PI, Math.PI);
      const distance = Phaser.Math.Between(24, 76);
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance * 0.72;
      const length = Phaser.Math.Between(7, 19);
      const width = Phaser.Math.FloatBetween(1.4, 3.2);
      ink.fillStyle(i % 3 === 0 ? 0x76091d : 0xd51b36, 0.96);
      ink.fillPoints([
        new Phaser.Geom.Point(dx, dy),
        new Phaser.Geom.Point(dx + Math.cos(angle) * length, dy + Math.sin(angle) * length + width),
        new Phaser.Geom.Point(dx + Math.cos(angle + 1.6) * width, dy + Math.sin(angle + 1.6) * width),
      ], true);
    }

    // Individual droplets travel outward and fall, rather than forming a perfect star.
    for (let i = 0; i < 17; i++) {
      const angle = Phaser.Math.FloatBetween(-Math.PI, Math.PI);
      const distance = Phaser.Math.Between(26, 92);
      const radius = Phaser.Math.FloatBetween(2.2, 5.3);
      const drop = this.add.ellipse(
        x + Math.cos(angle) * 12,
        y + Math.sin(angle) * 9,
        radius * 1.35,
        radius * 2.2,
        i % 4 === 0 ? 0x76091d : 0xd51b36,
        0.96,
      ).setRotation(angle + Math.PI / 2).setDepth(depth + 0.3);
      this.tweens.add({
        targets: drop,
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance * 0.58 + 18,
        alpha: 0,
        scaleX: 0.72,
        scaleY: 1.35,
        duration: Phaser.Math.Between(330, 540),
        ease: "Cubic.easeOut",
        onComplete: () => drop.destroy(),
      });
    }

    // A small wet mark grounds the effect on the street without leaving a giant oval.
    const pool = this.add.ellipse(x + Phaser.Math.Between(-8, 8), GROUND_TOP - 3, 68 * scale, 8 * scale, 0x8e0b22, 0.68)
      .setDepth(depth - 0.1);
    this.tweens.add({
      targets: [ink, pool],
      alpha: 0,
      duration: 620,
      ease: "Sine.easeOut",
      onComplete: () => { ink.destroy(); pool.destroy(); },
    });
  }

  private startVictoryCelebration() {
    if (this.celebrationActive || this.ended) return;
    this.celebrationActive = true;
    this.transitioning = true;
    this.hero.setVelocity(0, 0);
    this.hero.play("hero-idle", true);

    // These bonuses are real points and flow into the existing checkpoint/save system.
    const waveBonus = 5000;
    const bossBonus = 10000;
    const kissBonus = 2500;
    this.score += waveBonus + bossBonus + kissBonus;
    this.bestScore = Math.max(this.bestScore, this.score);
    this.updateHud();

    const shade = this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0x08030d, 0.82).setScrollFactor(0).setAlpha(0);
    const victoryTexture = this.textures.exists("victory-couple-hd")
      ? "victory-couple-hd"
      : this.textures.exists("victory-couple")
        ? "victory-couple"
        : null;
    const frame = victoryTexture
      ? this.add.rectangle(190, 274, 316, 474, 0x120a18, 1).setStrokeStyle(4, 0xff3d91, 1).setScrollFactor(0)
      : undefined;
    const art = victoryTexture
      ? this.add.image(135, 274, victoryTexture).setDisplaySize(296, 444).setScrollFactor(0).setAlpha(0)
      : undefined;
    if (art) this.victoryGirl = art;
    if (!art) console.error("[BAD CITY] Immagine della ragazza assente: controlla public/games/bad-city/special-events/victory-couple-hd.png");

    const title = this.add.text(690, 92, "IL VERO", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "39px", color: "#ffffff", stroke: "#170611", strokeThickness: 9,
    }).setOrigin(0.5).setScrollFactor(0).setAlpha(0);
    const title2 = this.add.text(690, 139, "VINCITORE!", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "49px", color: "#ffe02f", stroke: "#170611", strokeThickness: 10,
    }).setOrigin(0.5).setScrollFactor(0).setAlpha(0);
    const card = this.add.rectangle(690, 330, 426, 230, 0x160c1b, 0.97).setStrokeStyle(4, 0xf3c64b, 1).setScrollFactor(0);

    const overlayItems: Phaser.GameObjects.GameObject[] = [shade, title, title2, card];
    if (frame) overlayItems.push(frame);
    if (art) overlayItems.push(art);
    const rowY = [257, 303, 349];
    const labels = ["BONUS WAVE", "BOSS SCONFITTO", "BACIO SPECIALE"];
    const values = [waveBonus, bossBonus, kissBonus];
    rowY.forEach((y, index) => {
      const label = this.add.text(497, y, labels[index], {
        fontFamily: "Arial Black, Arial, sans-serif", fontSize: "16px", color: "#f7e9ef", stroke: "#09050d", strokeThickness: 3,
      }).setOrigin(0, 0.5).setScrollFactor(0);
      const value = this.add.text(884, y, "+" + values[index].toLocaleString("it-IT"), {
        fontFamily: "Arial Black, Arial, sans-serif", fontSize: "18px", color: "#ffffff", stroke: "#09050d", strokeThickness: 3,
      }).setOrigin(1, 0.5).setScrollFactor(0);
      overlayItems.push(label, value);
    });
    const separator = this.add.rectangle(690, 383, 380, 3, 0xf6d04a, 1).setScrollFactor(0);
    const totalLabel = this.add.text(500, 421, "TOTALE", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "24px", color: "#ffe02f", stroke: "#09050d", strokeThickness: 4,
    }).setOrigin(0, 0.5).setScrollFactor(0);
    const totalValue = this.add.text(884, 421, this.score.toLocaleString("it-IT").padStart(6, "0"), {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "28px", color: "#ffe02f", stroke: "#09050d", strokeThickness: 4,
    }).setOrigin(1, 0.5).setScrollFactor(0);
    const footer = this.add.text(WIDTH / 2, 500, "IL SINDACO È STATO SCONFITTO · BACIO SPECIALE!", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "15px", color: "#ff7aa9", stroke: "#180710", strokeThickness: 5,
    }).setOrigin(0.5).setScrollFactor(0);
    overlayItems.push(separator, totalLabel, totalValue, footer);

    const overlay = this.add.container(0, 0, overlayItems).setScrollFactor(0).setDepth(1500);
    this.victoryOverlay = overlay;
    const heart = this.add.text(190, 42, "♥", { fontFamily: "Arial Black, Arial, sans-serif", fontSize: "40px", color: "#ff3d91", stroke: "#2b0717", strokeThickness: 7 }).setOrigin(0.5).setScrollFactor(0).setAlpha(0);
    overlay.add(heart);
    this.tweens.add({ targets: shade, alpha: 1, duration: 220, ease: "Sine.easeOut" });
    if (art) this.tweens.add({ targets: art, x: 190, alpha: 1, scaleX: art.scaleX * 1.035, scaleY: art.scaleY * 1.035, duration: 620, ease: "Back.easeOut" });
    this.tweens.add({ targets: heart, alpha: 1, y: 30, duration: 480, yoyo: true, repeat: 2, ease: "Sine.easeInOut" });
    this.tweens.add({ targets: [title, title2], alpha: 1, duration: 460, ease: "Back.easeOut" });

    this.time.delayedCall(4400, () => {
      this.victoryOverlay?.destroy(true);
      this.victoryOverlay = undefined;
      this.victoryGirl = undefined;
      this.hero.setAngle(0);
      this.celebrationActive = false;
      this.transitioning = false;
    });
  }
  private startTrafficEvent() {
    if (this.trafficCar || !this.started || this.ended) return;
    this.trafficPending = false;
    this.trafficKills = 0;
    this.trafficThreshold = 6;

    const warningBack = this.add.rectangle(WIDTH / 2, 132, 500, 56, 0x21080d, 0.94)
      .setStrokeStyle(3, 0xffc936, 1)
      .setScrollFactor(0);
    const warningText = this.add.text(WIDTH / 2, 132, "ATTENZIONE! PAZZO AL VOLANTE!", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "19px",
      color: "#ffe04a",
      stroke: "#14070b",
      strokeThickness: 6,
    }).setOrigin(0.5).setScrollFactor(0);
    this.trafficWarning = this.add.container(0, 0, [warningBack, warningText]).setDepth(1320).setScrollFactor(0);

    this.time.delayedCall(1050, () => {
      this.trafficWarning?.destroy(true);
      this.trafficWarning = undefined;
      if (!this.started || this.ended) return;

      const viewLeft = this.cameras.main.worldView.x;
      const viewRight = viewLeft + WIDTH;
      const fromLeft = Math.random() > 0.5;
      this.trafficDirection = fromLeft ? 1 : -1;
      const carTexture = this.textures.exists("old-driver-car-hd")
        ? "old-driver-car-hd"
        : this.textures.exists("old-driver-car")
          ? "old-driver-car"
          : null;
      if (!carTexture) {
        console.error("[BAD CITY] Sprite automobile assente: controlla public/games/bad-city/special-events/old-driver-car-hd.png");
        this.showCombatText(this.hero.x, this.hero.y - 150, "AUTO NON CARICATA", "#ffd34a", 16);
        return;
      }
      const carScale = carTexture === "old-driver-car-hd" ? 0.23 : 1.34;
      const car = this.add.image(0, GROUND_TOP - 3, carTexture)
        .setOrigin(0.5, 1)
        .setScale(carScale)
        .setFlipX(!fromLeft)
        .setAngle(fromLeft ? -1.2 : 1.2)
        .setDepth(22);
      car.x = fromLeft ? viewLeft - car.displayWidth * 0.55 : viewRight + car.displayWidth * 0.55;
      this.trafficCarEndX = fromLeft
        ? viewRight + car.displayWidth * 0.55
        : viewLeft - car.displayWidth * 0.55;
      this.trafficCar = car;
      this.trafficHitHero = false;
      this.trafficSmokeNextAt = 0;
      this.trafficStreakNextAt = 0;
      this.trafficWheelAngle = 0;
      this.trafficWheels = [
        this.createTrafficWheel(car, -0.05, -0.205),
        this.createTrafficWheel(car, 0.285, -0.205),
      ];
      this.cameras.main.shake(120, 0.0028);
    });
  }

  private createTrafficWheel(car: Phaser.GameObjects.Image, xRatio: number, yRatio: number) {
    const wheel = this.add.container(
      car.x + (car.flipX ? -1 : 1) * car.displayWidth * xRatio,
      car.y + car.displayHeight * yRatio,
    ).setDepth(car.depth + 0.6);

    const radius = car.displayHeight * 0.115;
    const art = this.add.graphics();
    art.fillStyle(0x111217, 1);
    art.fillCircle(0, 0, radius);
    art.lineStyle(Math.max(2, radius * 0.12), 0x08090d, 1);
    art.strokeCircle(0, 0, radius);
    art.fillStyle(0x373b43, 1);
    art.fillCircle(0, 0, radius * 0.68);
    art.lineStyle(Math.max(1.5, radius * 0.075), 0xa5a9ae, 0.95);
    art.strokeCircle(0, 0, radius * 0.67);

    // Six asymmetric metal spokes make the wheel rotation easy to read at game speed.
    art.lineStyle(Math.max(2, radius * 0.15), 0xc3c5c8, 0.98);
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6;
      art.beginPath();
      art.moveTo(Math.cos(angle) * radius * 0.18, Math.sin(angle) * radius * 0.18);
      art.lineTo(Math.cos(angle + 0.14) * radius * 0.58, Math.sin(angle + 0.14) * radius * 0.58);
      art.strokePath();
    }
    art.fillStyle(0x15181e, 1);
    art.fillCircle(0, 0, radius * 0.2);
    art.lineStyle(Math.max(1, radius * 0.06), 0xf0c66c, 0.95);
    art.strokeCircle(0, 0, radius * 0.2);
    wheel.add(art);
    return wheel;
  }

  private updateTrafficCar(time: number, delta: number) {
    const car = this.trafficCar;
    if (!car) return;

    // Visible speed: rotating wheels, active chassis suspension and a rapid drive-by.
    const frameDelta = Phaser.Math.Clamp(delta, 0, 40);
    car.x += this.trafficDirection * 1580 * (frameDelta / 1000);
    car.y = GROUND_TOP - 3 + Math.sin(time / 38) * 2.4;
    car.setAngle(this.trafficDirection * (1.3 + Math.sin(time / 62) * 1.8));
    this.trafficWheelAngle += this.trafficDirection * frameDelta * 0.018;
    this.trafficWheels.forEach((wheel, index) => {
      const xRatio = index === 0 ? -0.05 : 0.285;
      wheel.x = car.x + (car.flipX ? -1 : 1) * car.displayWidth * xRatio;
      wheel.y = car.y + car.displayHeight * -0.205;
      wheel.setRotation(this.trafficWheelAngle);
    });

    // Short, sharp streaks behind the rear of the moving vehicle.
    if (time >= this.trafficStreakNextAt) {
      this.trafficStreakNextAt = time + 58;
      const streakX = car.x - this.trafficDirection * car.displayWidth * 0.42;
      const streakY = car.y - car.displayHeight * 0.22 + Phaser.Math.Between(-12, 12);
      const streak = this.add.graphics().setPosition(streakX, streakY).setDepth(car.depth - 0.2);
      for (let i = 0; i < 3; i++) {
        streak.lineStyle(i === 0 ? 3 : 1.7, i === 0 ? 0xffe6a3 : 0xf7a76c, 0.74 - i * 0.14);
        streak.beginPath();
        streak.moveTo(this.trafficDirection * 5, (i - 1) * 7);
        streak.lineTo(this.trafficDirection * 35, (i - 1) * 7 + Phaser.Math.Between(-3, 3));
        streak.strokePath();
      }
      this.tweens.add({
        targets: streak,
        x: streak.x - this.trafficDirection * 52,
        alpha: 0,
        duration: 190,
        ease: "Quad.easeOut",
        onComplete: () => streak.destroy(),
      });
    }
    if (
      (this.trafficDirection > 0 && car.x >= this.trafficCarEndX) ||
      (this.trafficDirection < 0 && car.x <= this.trafficCarEndX)
    ) {
      car.destroy();
      this.trafficWheels.forEach((wheel) => wheel.destroy());
      this.trafficWheels = [];
      this.trafficCar = undefined;
      return;
    }
    if (!this.hero.active || !this.hero.body.enable) return;

    // Animated tire smoke trails behind the rear wheel while the sedan skids across the street.
    if (time >= this.trafficSmokeNextAt) {
      this.trafficSmokeNextAt = time + 52;
      const rearX = car.x - this.trafficDirection * car.displayWidth * 0.36;
      const puff = this.add.ellipse(
        rearX + Phaser.Math.Between(-8, 8),
        GROUND_TOP - Phaser.Math.Between(18, 34),
        Phaser.Math.Between(24, 38),
        Phaser.Math.Between(16, 25),
        0xd8d9df,
        Phaser.Math.FloatBetween(0.5, 0.72),
      ).setDepth(21);
      this.tweens.add({
        targets: puff,
        x: puff.x - this.trafficDirection * Phaser.Math.Between(38, 70),
        y: puff.y - Phaser.Math.Between(20, 42),
        alpha: 0,
        scaleX: 2.2,
        scaleY: 1.8,
        duration: 560,
        ease: "Sine.easeOut",
        onComplete: () => puff.destroy(),
      });

      // Dark rubber streaks and brief amber sparks make the pass read as a real skid.
      const skid = this.add.ellipse(
        rearX,
        GROUND_TOP - 3,
        Phaser.Math.Between(34, 58),
        Phaser.Math.Between(4, 7),
        0x141116,
        0.62,
      ).setDepth(19).setRotation(Phaser.Math.FloatBetween(-0.025, 0.025));
      this.tweens.add({ targets: skid, alpha: 0, duration: 1350, ease: "Sine.easeOut", onComplete: () => skid.destroy() });

      if (Math.random() < 0.38) {
        const sparks = this.add.graphics().setPosition(rearX, GROUND_TOP - 8).setDepth(23);
        for (let i = 0; i < 5; i++) {
          const sx = Phaser.Math.Between(-7, 7);
          const sy = Phaser.Math.Between(-2, 3);
          sparks.lineStyle(Phaser.Math.FloatBetween(1.2, 2.5), i % 2 ? 0xffad27 : 0xffe26b, 0.95);
          sparks.beginPath();
          sparks.moveTo(sx, sy);
          sparks.lineTo(sx - this.trafficDirection * Phaser.Math.Between(9, 24), sy - Phaser.Math.Between(4, 13));
          sparks.strokePath();
        }
        this.tweens.add({
          targets: sparks,
          x: sparks.x - this.trafficDirection * 24,
          y: sparks.y - 7,
          alpha: 0,
          duration: 250,
          onComplete: () => sparks.destroy(),
        });
      }
    }

    if (this.trafficHitHero) return;
    const heroBody = this.hero.body;
    const overlapX = Math.abs(this.hero.x - car.x) < car.displayWidth * 0.34 + heroBody.width * 0.42;
    if (!overlapX) return;

    // Jumping over the car roof is a valid dodge; otherwise the sedan knocks the hero down.
    if (heroBody.bottom < GROUND_TOP - 42) return;
    this.trafficHitHero = true;
    this.damagePlayer(34, time);
    if (!this.ended) {
      this.attackLockedUntil = Math.max(this.attackLockedUntil, time + 920);
      this.heroKnockedDownUntil = time + 610;
      this.hero.setVelocityX(this.trafficDirection * 430);
      this.hero.setVelocityY(-255);
      this.hero.setAngle(-this.trafficDirection * 76);
      this.hero.play("hero-idle", true);
      this.showCombatText(this.hero.x, this.hero.y - 145, "SBALZATO!", "#ffd34a", 21);
      this.cameras.main.shake(330, 0.012);
    }
  }

  private async saveProgress(statusMessage: string) {
    this.reportSave("SALVATAGGIO IN CORSO…");
    try {
      const payload: JsonObject = {
        bestScore: this.bestScore,
        bestWave: this.bestWave,
        checkpointWave: this.checkpointWave,
        checkpointScore: this.checkpointScore,
        totalKills: this.totalKills,
        lastPlayedAt: new Date().toISOString(),
        // Keep lastRunScore for backwards compatibility with existing V1 saves.
        lastRunScore: this.score,
        saveVersion: 3,
      };
      const result = await this.bridge.saveProgress(payload, 3);
      this.reportSave(result.stored === "cloud" ? "SALVATO NEL CLOUD" : result.stored === "local" ? "SALVATO SUL DISPOSITIVO" : "SALVATAGGIO NON RIUSCITO");
      if (result.warning) console.warn("BAD CITY save:", result.warning);
      if (statusMessage && result.stored === "cloud") this.statusText?.setText(statusMessage);
    } catch (cause) {
      this.reportSave("SALVATAGGIO NON RIUSCITO");
      console.warn("BAD CITY progress save failed:", cause);
    }
  }

  private endRun() {
    if (this.ended) return;
    this.hideBossWarning();
    this.trafficCar?.destroy();
    this.trafficCar = undefined;
    this.trafficWheels.forEach((wheel) => wheel.destroy());
    this.trafficWheels = [];
    this.trafficWheelAngle = 0;
    this.trafficStreakNextAt = 0;
    this.trafficWarning?.destroy(true);
    this.trafficWarning = undefined;
    this.victoryGirl?.destroy();
    this.victoryGirl = undefined;
    this.victoryOverlay?.destroy(true);
    this.victoryOverlay = undefined;
    this.celebrationActive = false;
    this.transitioning = false;
    this.ended = true;
    this.started = false;

    // A failed attempt must never advance the checkpoint. The checkpoint is
    // written only when a wave starts/completes, so retrying the same wave
    // restores the score that was present before that wave began.
    // Keep the historical record independent from the resumable checkpoint.
    this.bestScore = Math.max(this.bestScore, this.score);
    this.bestWave = Math.max(this.bestWave, this.wave);

    this.hero.setVelocity(0, 0);
    this.hero.body.enable = false;
    this.enemies.getChildren().forEach((child) => (child as EnemySprite).setVelocity(0, 0));
    void this.saveProgress("RECORD AGGIORNATO · CHECKPOINT CONSERVATO");
    this.showGameOver();
  }

  private showGameOver() {
    const overlay = this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0x070407, 0.82).setScrollFactor(0).setDepth(700);
    const title = this.add.text(WIDTH / 2, 170, GAME_DEFEAT_TITLE, {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "54px", color: "#ff334d", stroke: "#19070c", strokeThickness: 8,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(701);
    const stats = this.add.text(WIDTH / 2, 235, `PUNTEGGIO  ${this.score.toString().padStart(6, "0")}     ·     WAVE ${this.wave.toString().padStart(2, "0")}\nELIMINAZIONI  ${this.kills}`, {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "15px", color: "#f4e8e9", align: "center", lineSpacing: 12,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(701);
    const button = this.add.rectangle(WIDTH / 2, 330, 260, 50, 0xe51830).setStrokeStyle(2, 0xff6573)
      .setInteractive({ useHandCursor: true }).setScrollFactor(0).setDepth(701);
    const buttonText = this.add.text(WIDTH / 2, 330, "RIPROVA", {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "15px", color: "#ffffff",
    }).setOrigin(0.5).setScrollFactor(0).setDepth(702);
    let restarted = false;
    const restart = () => {
      if (restarted) return;
      restarted = true;
      this.input.keyboard?.off("keydown-ENTER", restart);
      [overlay, title, stats, button, buttonText].forEach((item) => item.destroy());
      this.startRun(this.checkpointWave, true);
    };
    button.on("pointerdown", restart);
    this.input.keyboard?.once("keydown-ENTER", restart);
  }

  update(time: number, delta: number) {
    if (!this.started || this.ended) return;
    if (this.transitioning) return;
    if (
      this.heroKnockedDownUntil > 0 &&
      time >= this.heroKnockedDownUntil &&
      (this.hero.body.blocked.down || this.hero.body.touching.down)
    ) {
      this.heroKnockedDownUntil = 0;
      this.hero.setVelocityX(0);
      this.tweens.add({
        targets: this.hero,
        angle: 0,
        duration: 220,
        ease: "Back.easeOut",
        onComplete: () => {
          if (this.hero.active && (this.hero.body.blocked.down || this.hero.body.touching.down)) {
            this.hero.play("hero-idle", true);
          }
        },
      });
    }

    const left = this.cursors.left.isDown || this.keys.leftA.isDown || this.touch.left;
    const right = this.cursors.right.isDown || this.keys.rightD.isDown || this.touch.right;
    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.keys.jump) || (this.touch.jump && !this.touchPrevious.jump);
    const punchPressed = Phaser.Input.Keyboard.JustDown(this.keys.punch) || (this.touch.punch && !this.touchPrevious.punch);
    const kickPressed = Phaser.Input.Keyboard.JustDown(this.keys.kick) || (this.touch.kick && !this.touchPrevious.kick);
    const hookPressed = Phaser.Input.Keyboard.JustDown(this.keys.hook) || (this.touch.hook && !this.touchPrevious.hook);
    this.touchPrevious = { ...this.touch };

    if (time >= this.attackLockedUntil) {
      if (left !== right) {
        const direction = left ? -1 : 1;
        this.hero.setVelocityX(direction * 245);
        this.hero.setFlipX(direction < 0);
        if (this.hero.anims.currentAnim?.key !== "hero-walk") this.hero.play("hero-walk");
      } else {
        this.hero.setVelocityX(0);
        if (this.hero.body.blocked.down && this.hero.anims.currentAnim?.key !== "hero-idle") this.hero.play("hero-idle");
      }
    }

    if (jumpPressed && (this.hero.body.blocked.down || this.hero.body.touching.down) && time >= this.attackLockedUntil) {
      this.hero.setVelocityY(-490);
    }
    if (punchPressed) this.attack("punch", time);
    else if (kickPressed) this.attack("kick", time);
    else if (hookPressed) this.attack("hook", time);

    if (this.remainingToSpawn > 0 && time >= this.nextSpawnAt) {
      const enemyPool: EnemyKind[] = ["thug", "heavy", "agile", "armored"];
      const kind = enemyPool[(this.wave + this.remainingToSpawn) % enemyPool.length];
      this.spawnEnemy(kind);
      this.remainingToSpawn -= 1;
      this.nextSpawnAt = time + 1450;
    }

    const activeEnemies = this.enemies.getChildren().filter((child) => child.active) as EnemySprite[];
    const bossActive = activeEnemies.some((enemy) => enemy.kind === "boss" && enemy.state !== "defeated");
    if (this.trafficPending && !this.trafficCar && !bossActive && !this.bossPending && !this.celebrationActive) {
      this.startTrafficEvent();
    }
    if (this.trafficCar) this.updateTrafficCar(time, delta);
    activeEnemies.forEach((enemy) => {
      if (this.ended || enemy.state === "defeated") return;
      const dx = this.hero.x - enemy.x;
      const distance = Math.abs(dx);
      const verticalDistance = Math.abs(this.hero.y - enemy.y);
      enemy.setFlipX(dx < 0);
      enemy.setDepth(18 + enemy.y * 0.001);
      enemy.shadow.setPosition(enemy.x, GROUND_TOP - 7);
      enemy.healthBar.clear();

      if (enemy.kind === "boss" && !enemy.phaseTwo && enemy.hp / enemy.maxHp <= 0.5) {
        enemy.phaseTwo = true;
        enemy.speed += 42;
        enemy.nextAttackAt = time + 420;
        enemy.setTint(0xffc7ba);
        this.tweens.add({
          targets: enemy,
          angle: 7,
          duration: 140,
          yoyo: true,
          repeat: 1,
          ease: "Back.easeOut",
        });
        this.cameras.main.shake(350, 0.009);
        this.showCombatText(WIDTH / 2, 180, "IL SINDACO · FASE FURIOSA!", "#ff4a42", 23);
        this.time.delayedCall(260, () => {
          if (enemy.active && enemy.state !== "defeated") {
            enemy.clearTint();
          }
        });
      }

      if (enemy.kind !== "boss" && (enemy.kind !== "thug" || enemy.hp < enemy.maxHp)) {
        const barWidth = 56;
        const barY = enemy.y - enemy.displayHeight * 0.86;
        enemy.healthBar.fillStyle(0x160a0e, 0.9).fillRoundedRect(enemy.x - barWidth / 2, barY, barWidth, 7, 3);
        enemy.healthBar.fillStyle(0xe58a3d, 1)
          .fillRoundedRect(enemy.x - barWidth / 2 + 2, barY + 2, Math.max(0, (barWidth - 4) * (enemy.hp / enemy.maxHp)), 3, 2);
      }

      if (enemy.state === "hit") {
        this.clearEnemyAlert(enemy);
        enemy.setVelocityX(Math.sign(enemy.x - this.hero.x) * (enemy.kind === "boss" ? 75 : 115));
        if (time < enemy.stateUntil) return;
        enemy.state = "approach";
        enemy.clearTint();
        this.playEnemyAnimation(enemy, "idle", true);
      }

      if (enemy.state === "charging") {
        const chargeDirection = Math.sign(this.hero.x - enemy.x) || 1;
        enemy.setVelocityX(chargeDirection * (enemy.phaseTwo ? 455 : 365));
        if (!enemy.attackHit && distance < (enemy.phaseTwo ? 112 : 96) && verticalDistance < 104) {
          enemy.attackHit = true;
          this.damagePlayer(enemy.phaseTwo ? 28 : 23, time);
          this.createImpact(this.hero.x, this.hero.y - 72, 0xff4a3d, true);
        }
        if (time >= enemy.stateUntil || enemy.x < 45 || enemy.x > WORLD_WIDTH - 45 || (enemy.attackHit && time > enemy.stateUntil - 230)) {
          enemy.setVelocityX(0);
          enemy.state = "recover";
          enemy.stateUntil = time + 780;
          enemy.setAngle(0);
          this.playEnemyAnimation(enemy, "idle", true);
        }
        return;
      }

      if (enemy.state === "windup") {
        this.moveEnemySmoothly(enemy, 0, 0, delta);
        if (enemy.kind !== "boss" && enemy.alert) {
          enemy.alert.setPosition(enemy.x, enemy.y - enemy.displayHeight - 8);
          enemy.alert.setAlpha(0.55 + Math.abs(Math.sin(time / 65)) * 0.45);
        }
        if (time >= enemy.stateUntil) {
          enemy.alert?.destroy();
          enemy.alert = undefined;
          if (enemy.kind === "boss") this.hideBossWarning();
          if (enemy.kind === "boss" && enemy.attackStyle === "charge") {
            enemy.state = "charging";
            enemy.stateUntil = time + (enemy.phaseTwo ? 720 : 620);
            enemy.attackHit = false;
            const chargeDirection = Math.sign(this.hero.x - enemy.x) || 1;
            enemy.setVelocityX(chargeDirection * (enemy.phaseTwo ? 455 : 365));
            enemy.play("boss-charge", true);
            enemy.setAngle(-chargeDirection * 7);
            this.cameras.main.shake(105, 0.005);
            return;
          }
          if (enemy.kind === "boss" && enemy.attackStyle === "slam") {
            enemy.state = "recover";
            enemy.stateUntil = time + (enemy.phaseTwo ? 1050 : 880);
            enemy.setVelocityX(0);
            this.playEnemyAnimation(enemy, "attack", true);
            const radius = enemy.phaseTwo ? 236 : 190;
            const wave = this.add.ellipse(enemy.x, GROUND_TOP - 12, 72, 22, 0xff3d53, 0.20).setStrokeStyle(6, 0xff5668, 0.95).setDepth(50);
            this.tweens.add({ targets: wave, scaleX: radius / 36, scaleY: 3.8, alpha: 0, duration: 420, onComplete: () => wave.destroy() });
            this.cameras.main.shake(260, 0.008);
            if (distance < radius && verticalDistance < 106 && this.hero.body.blocked.down) {
              this.damagePlayer(enemy.phaseTwo ? 27 : 21, time);
              this.showCombatText(this.hero.x, this.hero.y - 180, "ONDA D'URTO!", "#ff684f", 17);
            } else {
              this.showCombatText(enemy.x, enemy.y - enemy.displayHeight, "SCHIACCIAMENTO!", "#ff9b5b", 14);
            }
            return;
          }
          enemy.state = "recover";
          enemy.stateUntil = time + (enemy.kind === "boss" ? 650 : 460);
          this.playEnemyAnimation(enemy, "attack", true);
          const attackRange = enemy.kind === "boss" ? 154 : enemy.kind === "heavy" || enemy.kind === "armored" ? 112 : enemy.kind === "agile" ? 98 : 90;
          if (distance < attackRange && verticalDistance < 90) {
            this.damagePlayer(enemy.kind === "boss" ? (enemy.phaseTwo ? 25 : 19) : enemy.kind === "heavy" ? 18 : enemy.kind === "armored" ? 16 : enemy.kind === "agile" ? 8 : 10, time);
          } else {
            this.showCombatText(enemy.x, enemy.y - enemy.displayHeight, "MANCATO!", "#d8aab0", 10);
          }
        }
        return;
      }

      if (enemy.state === "recover") {
        this.moveEnemySmoothly(enemy, 0, 0, delta);
        if (time < enemy.stateUntil) return;
        enemy.state = "approach";
        this.playEnemyAnimation(enemy, "idle", true);
      }

      const stoppingDistance = enemy.kind === "boss" ? 142 : enemy.kind === "heavy" || enemy.kind === "armored" ? 104 : enemy.kind === "agile" ? 70 : 82;
      if (distance > stoppingDistance || verticalDistance > 78) {
        enemy.state = "approach";
        const direction = Math.sign(dx) || 1;
        let pace = 1;
        let targetAngle = 0;
        if (enemy.kind === "heavy") {
          // Heavy footwork remains weighty but avoids abrupt speed surges.
          const stride = Math.sin((time + enemy.motionOffset) / 430);
          pace = 0.88 + stride * 0.08;
          targetAngle = -direction * stride * 1.2;
        } else if (enemy.kind === "agile") {
          // Light, controlled footwork: a subtle weave without sudden velocity changes.
          const weave = Math.sin((time + enemy.motionOffset) / 420);
          pace = 0.96 + weave * 0.025;
          targetAngle = weave * 0.55;
        } else if (enemy.kind === "armored") {
          // The armored fighter advances with a slow, guarded transfer of weight.
          const step = Math.sin((time + enemy.motionOffset) / 420);
          pace = 0.91 + Math.max(0, step) * 0.08;
          targetAngle = step * 0.5;
        }
        this.moveEnemySmoothly(enemy, direction * enemy.speed * pace, targetAngle, delta);
        const walkKey = this.enemyAnimationKey(enemy, "walk");
        if (walkKey && enemy.anims.currentAnim?.key !== walkKey) this.playEnemyAnimation(enemy, "walk", true);
      } else {
        this.moveEnemySmoothly(enemy, 0, 0, delta);
        if (Math.abs(enemy.body.velocity.x) > 18) {
          const walkKey = this.enemyAnimationKey(enemy, "walk");
          if (walkKey && enemy.anims.currentAnim?.key !== walkKey) this.playEnemyAnimation(enemy, "walk", true);
        } else {
          const idleKey = this.enemyAnimationKey(enemy, "idle");
          if (idleKey && enemy.anims.currentAnim?.key !== idleKey) this.playEnemyAnimation(enemy, "idle", true);
        }
        if (time >= enemy.nextAttackAt) {
          enemy.state = "windup";
          if (enemy.kind === "boss") {
            enemy.bossAttackCount = (enemy.bossAttackCount ?? 0) + 1;
            const pattern = (enemy.bossAttackCount - 1) % 3;
            enemy.attackStyle = pattern === 0 ? "charge" : pattern === 1 ? "slam" : "strike";
            enemy.stateUntil = time + (enemy.phaseTwo ? 430 : 560);
            enemy.nextAttackAt = time + (enemy.phaseTwo ? 1250 : 1750);
          } else {
            enemy.attackStyle = "strike";
            enemy.stateUntil = time + (enemy.kind === "agile" ? 280 : enemy.kind === "heavy" ? 520 : enemy.kind === "armored" ? 460 : 390);
            enemy.nextAttackAt = time + (enemy.kind === "heavy" || enemy.kind === "armored" ? 2050 : enemy.kind === "agile" ? 1500 : 2250);
            const facing = Math.sign(dx) || 1;
            if (enemy.kind === "heavy") {
              // Shoulder-first wind-up: the heavy visibly loads its weight before striking.
              this.tweens.add({ targets: enemy, angle: -facing * 7, scaleX: enemy.scaleX * 1.07, scaleY: enemy.scaleY * 0.96, duration: 230, yoyo: true, ease: "Back.easeOut" });
            } else if (enemy.kind === "agile") {
              // A quick double feint makes the agile fighter hard to read.
              this.tweens.add({ targets: enemy, x: enemy.x - facing * 18, angle: facing * 5, duration: 70, yoyo: true, repeat: 1, ease: "Sine.easeInOut" });
            } else if (enemy.kind === "armored") {
              // The armored fighter braces behind its chest plate before attacking.
              this.tweens.add({ targets: enemy, angle: facing * 3, scaleX: enemy.scaleX * 0.94, scaleY: enemy.scaleY * 1.035, duration: 220, yoyo: true, ease: "Sine.easeInOut" });
            }
          }
          this.clearEnemyAlert(enemy);
          if (enemy.kind === "boss") {
            this.showBossWarning("ATTACCO IN ARRIVO · SCHIVA!");
          } else {
            enemy.alert = this.add.text(enemy.x, enemy.y - enemy.displayHeight - 8, "!", {
              fontFamily: "Arial Black, Arial, sans-serif", fontSize: "24px", color: "#ff3e58", stroke: "#15070a", strokeThickness: 5,
            }).setOrigin(0.5, 1).setDepth(46);
          }
        }
      }
    });

    if (this.ended) return;
    if (this.remainingToSpawn <= 0 && activeEnemies.length === 0 && this.bossPending && !this.bossSpawned) {
      this.bossSpawned = true;
      this.spawnEnemy("boss");
    } else if (this.remainingToSpawn <= 0 && activeEnemies.length === 0 && (!this.bossPending || this.bossSpawned)) {
      this.completeWave(time);
    }

    if (this.hero.y > HEIGHT + 140) this.damagePlayer(100, time);
    this.heroShadow?.setPosition(this.hero.x, GROUND_TOP + 4).setScale(1, Phaser.Math.Clamp(1 - Math.abs(this.hero.y - (GROUND_TOP - 1)) / 520, 0.32, 1));
    if (time > this.comboExpiresAt && this.comboCount > 0) {
      this.comboCount = 0;
      this.comboText?.setVisible(false);
    }
    this.updateHud();
  }

  private completeWave(time: number) {
    void time; // Wave completion uses scene state; no timestamp is needed here.
    if (this.transitioning) return;
    this.hideBossWarning();
    this.transitioning = true;
    this.bestWave = Math.max(this.bestWave, this.wave);
    this.checkpointWave = this.wave + 1;
    this.score += 250 * this.wave;
    this.checkpointScore = this.score;
    this.bestScore = Math.max(this.bestScore, this.score);
    this.updateHud();
    void this.saveProgress("WAVE COMPLETATA · PROGRESSI SALVATI");
    const clearedBossWave = this.wave % 3 === 0;
    const clear = this.add.text(WIDTH / 2, HEIGHT / 2, clearedBossWave
      ? `BOSS SCONFITTO!  ·  WAVE ${this.wave}  +${250 * this.wave}`
      : `WAVE ${this.wave} COMPLETATA  +${250 * this.wave}`, {
      fontFamily: "Arial Black, Arial, sans-serif", fontSize: "24px", color: "#ffd43b", stroke: "#1a080c", strokeThickness: 6,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1100);
    this.time.delayedCall(1800, () => {
      clear.destroy();
      if (!this.ended) this.beginWave(this.wave + 1);
    });
  }

  private onShutdown() {
    this.hideBossWarning();
    this.trafficCar?.destroy();
    this.trafficWheels.forEach((wheel) => wheel.destroy());
    this.trafficWheels = [];
    this.trafficWarning?.destroy(true);
    this.victoryGirl?.destroy();
    this.victoryOverlay?.destroy(true);
    this.enemies?.getChildren().forEach((child) => this.clearEnemyAlert(child as EnemySprite));
    this.scale.off(Phaser.Scale.Events.RESIZE, this.onResize, this);
    this.touch.left = false;
    this.touch.right = false;
    this.touch.jump = false;
    this.touch.punch = false;
    this.touch.kick = false;
    this.touch.hook = false;
  }
}

export default function BadCityGame({ bridge }: GameRuntimeProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<TouchState>({ ...EMPTY_TOUCH });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState("SALVATAGGIO IN ATTESA");

  useEffect(() => {
    let cancelled = false;
    let game: Phaser.Game | null = null;

    async function boot() {
      setLoading(true);
      setError(null);
      let snapshot: GameProgressSnapshot | null = null;
      try {
        snapshot = await bridge.loadProgress();
      } catch (cause) {
        console.warn("BAD CITY: caricamento cloud non riuscito; avvio senza checkpoint.", cause);
      }
      if (cancelled || !hostRef.current) return;

      try {
        const saved = readSave(snapshot);
        const scene = new BadCityScene({
          bridge,
          touch: touchRef.current,
          initialSave: saved,
          reportSave: setSaveMessage,
        });
        game = new Phaser.Game({
          type: Phaser.AUTO,
          parent: hostRef.current,
          width: WIDTH,
          height: HEIGHT,
          backgroundColor: "#100b10",
          transparent: false,
          antialias: true,
          roundPixels: true,
          physics: {
            default: "arcade",
            arcade: { gravity: { x: 0, y: 1000 }, debug: false },
          },
          scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH,
            width: WIDTH,
            height: HEIGHT,
          },
          input: { keyboard: true, activePointers: 4 },
          scene: [scene],
        });
        if (!cancelled) setLoading(false);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Errore durante l'avvio di BAD CITY.");
        setLoading(false);
      }
    }

    void boot().catch((cause: unknown) => {
      if (!cancelled) {
        setError(cause instanceof Error ? cause.message : "Non è stato possibile avviare BAD CITY.");
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
      game?.destroy(true);
      touchRef.current = { ...EMPTY_TOUCH };
    };
  }, [bridge]);

  function setTouch(name: keyof TouchState, pressed: boolean) {
    touchRef.current[name] = pressed;
  }

  const controls: { key: keyof TouchState; label: string; className?: string }[] = [
    { key: "left", label: "◀" },
    { key: "right", label: "▶" },
    { key: "jump", label: "SALTO", className: "touch-jump" },
    { key: "punch", label: "PUGNO", className: "touch-punch" },
    { key: "kick", label: "CALCIO", className: "touch-kick" },
    { key: "hook", label: "SPECIALE", className: "touch-hook" },
  ];

  return (
    <div className="relative h-full min-h-[260px] w-full overflow-hidden bg-[#0c080a]">
      <div ref={hostRef} className="absolute inset-0 flex items-center justify-center [&>canvas]:max-h-full [&>canvas]:max-w-full" />
      {loading && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#0c080a] text-center">
          <div>
            <div className="text-xs font-black tracking-[0.2em] text-yellow-400">SLAMKADE ARCADE</div>
            <p className="mt-2 text-sm text-zinc-300">Caricamento BAD CITY…</p>
          </div>
        </div>
      )}
      {error && (
        <div role="alert" className="absolute inset-0 z-40 flex items-center justify-center bg-[#0c080a] px-6 text-center">
          <div>
            <p className="font-black text-red-300">Non è stato possibile avviare BAD CITY.</p>
            <p className="mt-2 text-xs text-zinc-400">{error}</p>
          </div>
        </div>
      )}
      <div className="absolute bottom-2 left-2 z-20 hidden rounded bg-black/70 px-2 py-1 text-[9px] font-bold tracking-wide text-zinc-300 md:block">
        A / D o ← → MUOVI · SPAZIO SALTO · J PUGNO · K CALCIO · L SPECIALE (CARICA)
      </div>
      <div className="absolute bottom-2 right-2 z-20 rounded bg-black/70 px-2 py-1 text-[9px] font-bold text-emerald-300">
        {saveMessage}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-9 z-20 flex items-end justify-between px-3 md:hidden">
        <div className="pointer-events-auto flex gap-2">
          {controls.slice(0, 2).map((control) => (
            <button
              key={control.key}
              type="button"
              aria-label={control.label}
              onPointerDown={(event) => { event.preventDefault(); setTouch(control.key, true); }}
              onPointerUp={() => setTouch(control.key, false)}
              onPointerLeave={() => setTouch(control.key, false)}
              onPointerCancel={() => setTouch(control.key, false)}
              className="h-12 w-12 touch-none rounded-full border border-zinc-500/70 bg-black/65 text-lg font-black text-white active:border-yellow-400 active:bg-red-800/80"
            >
              {control.label}
            </button>
          ))}
        </div>
        <div className="pointer-events-auto flex gap-2">
          {controls.slice(2).map((control) => (
            <button
              key={control.key}
              type="button"
              aria-label={control.label}
              onPointerDown={(event) => { event.preventDefault(); setTouch(control.key, true); }}
              onPointerUp={() => setTouch(control.key, false)}
              onPointerLeave={() => setTouch(control.key, false)}
              onPointerCancel={() => setTouch(control.key, false)}
              className={`h-12 min-w-12 touch-none rounded-full border border-zinc-500/70 bg-black/70 px-2 text-[9px] font-black text-white active:border-yellow-400 active:bg-red-800/80 ${control.className ?? ""}`}
            >
              {control.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
