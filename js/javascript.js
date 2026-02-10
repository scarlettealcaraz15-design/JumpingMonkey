//Variables y funciones comunes
var level = 1;
var playerQuantity = 1;
var player = "";
var secondPlayer = "";
var stars = "";
var scoreText;
var scoreTextPlayer2;
var bombs = "";
var goLeftP1 = false;
var goLeftP2 = false;
var goRightP1 = false;
var goRightP2 = false;
var goUpP1 = false;
var goUpP2 = false;
var musicStart = true;
var levelName = 'Easy';
var modeName = '1 Player';
var arrayLevels = ['Easy','Medium', 'Hard'];
var arrayModes = ['1 Player','2 Players'];

class MainScene extends Phaser.Scene {
    constructor() {
        super('gameScene');
    }
    preload() {
    }

    create() {
        this.add.image(400, 265, 'jungle').setScale(2);
        var platforms = this.physics.add.staticGroup();
        platforms.create(180, 530, 'ground');
        platforms.create(560, 530, 'ground');
        platforms.create(800, 530, 'platform');
        platforms.create(180, 500, 'ground');
        platforms.create(560, 500, 'ground');
        platforms.create(800, 500, 'platform');

        if (level == 1) {
            platforms.create(400, 400, 'ground');
            platforms.create(300, 280, 'ground');
            platforms.create(50, 190, 'ground');
            platforms.create(750, 160, 'ground');
        }else if (level == 2) {
            platforms.create(145, 100, 'ground');
            platforms.create(240, 100, 'ground');
            platforms.create(240, 220, 'ground');
            platforms.create(240, 320, 'ground');
            platforms.create(480, 320, 'ground');
            platforms.create(240, 420, 'ground');
            platforms.create(520, 420, 'ground');
        }else if (level == 3) {
            platforms.create(145, 100, 'ground');
            platforms.create(335, 100, 'ground');
            platforms.create(430, 100, 'ground');
            platforms.create(240, 220, 'ground');
            platforms.create(525, 220, 'ground');
            platforms.create(535, 320, 'ground');
            platforms.create(240, 420, 'ground');
            platforms.create(715, 420, 'ground');
        }

        player = this.physics.add.sprite(450,400, 'dude');
        player.setCollideWorldBounds(true);
        player.setBounce(0.2);
        this.physics.add.collider(player, platforms);

        if (playerQuantity == 2) {
            secondPlayer = this.physics.add.sprite(500,400, 'secondPlayer');
            secondPlayer.setCollideWorldBounds(true);
            secondPlayer.setBounce(0.2);
            this.physics.add.collider(secondPlayer, platforms);
        }

        stars = this.physics.add.group({
            key: 'star',
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 50}
        });
        this.physics.add.collider(stars, platforms);
        stars.children.iterate(function (child) {
            child.setBounce(0.5);
        })
        this.physics.add.overlap(player, stars, collectStar, null, this);

        if (playerQuantity == 2) {
            this.physics.add.overlap(secondPlayer, stars, collectStarPlayer2, null, this);
        }

        function collectStar (player, star) {
            player.score += 10;
            scoreText.setText('Score: ' + player.score);
            colliderStar(star, this);
        }

        function collectStarPlayer2 (player, star) {
            secondPlayer.score += 10;
            scoreTextPlayer2.setText('Score: ' + secondPlayer.score);
            colliderStar(star, this);
        }

        function colliderStar(star, context) {
            const musicStar = context.sound.add('getStar');
            musicStar.play({
                volume: 0.25,
                loop: false
            });
            star.disableBody(true, true);
            if (stars.countActive(true) === 0) {
                stars.children.iterate(function (child) {
                    child.enableBody(true, child.x, 0, true, true);
                });
                var bomb = bombs.create(Phaser.Math.Between(0,800), 16, 'bomb');
                bomb.setBounce(1);
                bomb.setCollideWorldBounds(true);
                bomb.setVelocity(Phaser.Math.Between(-400*level, 400*level), 20);
            }
        }
        bombs = this.physics.add.group();
        this.physics.add.collider(bombs, platforms);
        this.physics.add.collider(player, bombs, hitBomb, null, this);
        this.physics.add.collider(secondPlayer, bombs, hitBomb, null, this);

        function hitBomb (element, bomb)
        {
            const musicCrash = this.sound.add('crash');
            musicCrash.play({
                volume: 0.25,
                loop: false
            });
            if (playerQuantity == 1) {
                this.physics.pause();
                player.setTint(0xff0000);
                player.anims.play('turn');

                this.time.addEvent({
                    delay: 1500,
                    loop: false,
                    callback: () => {
                        this.scene.start("endScene");
                    }
                });
            }else {
                if (element.anims.currentFrame.textureKey == "secondPlayer") {
                    if (secondPlayer.score - 50 <= 0) {
                        secondPlayer.score = 0;
                    }else{
                        secondPlayer.score -= 50;
                    }
                    scoreTextPlayer2.setText('Score: ' + secondPlayer.score);
                }else {
                    if (player.score - 50 <= 0) {
                        player.score = 0;
                    }else{
                        player.score -= 50;
                    }
                    scoreText.setText('Score: ' + player.score);
                }
            }
        }

        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('dude', {start: 0, end: 3}),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'turn',
            frames: [{key: 'dude', frame: 4}],
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('dude', {start: 5, end: 8}),
            frameRate: 10,
            repeat: -1
        });

        if (playerQuantity == 2) {
            this.anims.create({
                key: 'leftP2',
                frames: this.anims.generateFrameNumbers('secondPlayer', {start: 0, end: 3}),
                frameRate: 10,
                repeat: -1
            });
    
            this.anims.create({
                key: 'turnP2',
                frames: [{key: 'secondPlayer', frame: 4}],
                frameRate: 10,
                repeat: -1
            });
    
            this.anims.create({
                key: 'rightP2',
                frames: this.anims.generateFrameNumbers('secondPlayer', {start: 5, end: 8}),
                frameRate: 10,
                repeat: -1
            });
        }

        player.score = 0;
        scoreText = this.add.text(16, 16, 'score: 0', { fontSize: '32px', fill: '#000'});

        if (playerQuantity == 2) {
            secondPlayer.score = 0;
            scoreTextPlayer2 = this.add.text(600, 16, 'score: 0', { fontSize: '32px', fill: '#000'});
            this.gameTime = 60;
            this.timeText = this.add.text(350, 0, this.gameTime, {fontFamily: 'font1', fontSize: 64, color: 'white'});
            this.refreshTime();
        }

        /* MOBILE CONTROLS */
        if (screen.width <= 900) {
            this.add.image(100, 450, 'controlsPlayer1').setScale(0.5);
            const leftOptionP1 = this.add.zone(15, 420, 50, 50);
            leftOptionP1.setOrigin(0);
            leftOptionP1.setInteractive();
            leftOptionP1.on('pointerdown', () => setLeftP1(true));
            leftOptionP1.on('pointerup', () => setLeftP1(false));
            leftOptionP1.on('pointerout', () => setLeftP1(false));
            //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(leftOptionP1);

            const rightOptionP1 = this.add.zone(130, 420, 50, 50);
            rightOptionP1.setOrigin(0);
            rightOptionP1.setInteractive();
            rightOptionP1.on('pointerdown', () => setRightP1(true));
            rightOptionP1.on('pointerup', () => setRightP1(false));
            rightOptionP1.on('pointerout', () => setRightP1(false));
            //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(rightOptionP1);

            const upOptionP1 = this.add.zone(75, 395, 50, 50);
            upOptionP1.setOrigin(0);
            upOptionP1.setInteractive();
            upOptionP1.on('pointerdown', () => setUpP1(true));
            upOptionP1.on('pointerup', () => setUpP1(false));
            upOptionP1.on('pointerout', () => setUpP1(false));
            //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(upOptionP1);

            if (playerQuantity == 2) {
                this.add.image(700, 450, 'controlsPlayer2').setScale(0.5);
                const leftOptionP2 = this.add.zone(615, 420, 50, 50);
                leftOptionP2.setOrigin(0);
                leftOptionP2.setInteractive();
                leftOptionP2.on('pointerdown', () => setLeftP2(true));
                leftOptionP2.on('pointerup', () => setLeftP2(false));
                leftOptionP2.on('pointerout', () => setLeftP2(false));
                //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(leftOptionP2);

                const rightOptionP2 = this.add.zone(730, 420, 50, 50);
                rightOptionP2.setOrigin(0);
                rightOptionP2.setInteractive();
                rightOptionP2.on('pointerdown', () => setRightP2(true));
                rightOptionP2.on('pointerup', () => setRightP2(false));
                rightOptionP2.on('pointerout', () => setRightP2(false));
                //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(rightOptionP2);

                const upOptionP2 = this.add.zone(675, 395, 50, 50);
                upOptionP2.setOrigin(0);
                upOptionP2.setInteractive();
                upOptionP2.on('pointerdown', () => setUpP2(true));
                upOptionP2.on('pointerup', () => setUpP2(false));
                upOptionP2.on('pointerout', () => setUpP2(false));
                //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(upOptionP2);
            }

            function setLeftP1(status) {
                goLeftP1 = status;
            }

            function setLeftP2(status) {
                goLeftP2 = status;
            }

            function setRightP1(status) {
                goRightP1 = status;
            }

            function setRightP2(status) {
                goRightP2 = status;
            }

            function setUpP1(status) {
                goUpP1 = status;
            }

            function setUpP2(status) {
                goUpP2 = status;
            }
        }
        /* END MOBILE CONTROLS */
    }

    refreshTime() {
        this.gameTime--;
        this.timeText.setText(this.gameTime);
        if (this.gameTime === 0){
            this.physics.pause();
            player.setTint(0xff0000);
            secondPlayer.setTint(0xff0000);
            player.anims.play('turn');
            secondPlayer.anims.play('turnP2');
            this.time.addEvent({
                delay: 1500,
                loop: false,
                callback: () => {
                    this.scene.start("endScene");
                }
            });
        }else {
            this.time.delayedCall(1000, this.refreshTime, [], this);
        }
    }


    update() {
        var cursors = this.input.keyboard.createCursorKeys();
        if (cursors.left.isDown || goLeftP1){
            player.setVelocityX(-160);
            player.anims.play('left', true);
        }else if (cursors.right.isDown || goRightP1) {
            player.setVelocityX(160);
            player.anims.play('right', true);
        }else {
            player.setVelocityX(0);
            player.anims.play('turn', true);
        }

        if ((cursors.up.isDown || goUpP1) && player.body.touching.down) {
            player.setVelocityY(-330);
        }

        if (playerQuantity == 2) {
            var keyObjUp = this.input.keyboard.addKey('W');
            var player2Up = keyObjUp.isDown;

            if ((player2Up || goUpP2) && secondPlayer.body.touching.down) {
                secondPlayer.setVelocityY(-330);
            }
            var keyObjLeft = this.input.keyboard.addKey('A');
            var player2Left = keyObjLeft.isDown;
            var keyObjRight = this.input.keyboard.addKey('D');
            var player2Right = keyObjRight.isDown;

            if (player2Left || goLeftP2) {
                this.goLeft(secondPlayer);
            }else if (player2Right || goRightP2) {
                this.goRight(secondPlayer);
            }else {
                this.turn(secondPlayer);
            }
        }
    }

    goLeft(elem){
        elem.setVelocityX(-160);
        elem.anims.play('leftP2', true);
    }

    goRight(elem){
        elem.setVelocityX(160);
        elem.anims.play('rightP2', true);
    }

    turn(elem){
        elem.setVelocityX(0);
        elem.anims.play('turnP2', true);
    }
}

class Menu extends Phaser.Scene {
    constructor() {
        super('menuScene');
    }
    preload() {
        var progressBar = this.add.graphics();
        var width = this.cameras.main.width;
        var height = this.cameras.main.height;
        var loadingText = this.add.text(width /2, height /2 -50, 'Loading...', {font: '20px monospace', fill: '#ffffff'});
        var percentText = this.add.text(width /2, height -180, '0%', {font: '18px monospace', fill: '#ffffff'});
        var assetText = this.add.text(width /2, height -100, '', {font: '18px monospace', fill: '#ffffff'});

        this.load.on('progress', function (value) {
            percentText.setText(parseInt(value * 100) + '%');
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(250, 280, 300 * value, 30);
        });

        this.load.on('fileprogress', function (file) {
            assetText.setText('Loading asset: ' + file.key);
        });

        this.load.on('complete', function () {
            progressBar.destroy();
            loadingText.destroy();
            percentText.destroy();
            assetText.destroy();
        });

        this.load.baseURL = './';
        this.load.image('jungle', '../img/background.png');
        this.load.image('platform', '../img/platform1.png');
        this.load.image('ground', '../img/platform4.png');
        this.load.image('star', '../img/star.png');
        this.load.image('bomb', '../img/bomb.png');
        this.load.image('controlsPlayer1', '../img/Player1.png');
        this.load.image('controlsPlayer2', '../img/Player2.png');
        this.load.spritesheet('dude', '../img/dude.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('secondPlayer', '../img/secondPlayer.png', { frameWidth: 32, frameHeight: 48 });
        this.load.audio('music', '../sounds/Banana_Craziness.mp3');
        this.load.audio('getStar', '../sounds/Rise06.mp3');
        this.load.audio('crash', '../sounds/bzzzt.wav');
        this.load.image('logo', '../img/JumpingMonkey.png');
        this.load.image('monkey', '../img/monkey.png');
        this.load.image('buttons-menu', '../img/buttons.png');
        this.load.image('buttons-level', '../img/levelButtons.png');
        this.load.image('buttons-mode', '../img/modeButtons.png');
        this.load.image('p1Text', '../img/Player1text.png');
        this.load.image('p2Text', '../img/Player2text.png');
    }

    create() {
        if (musicStart) {
            musicStart = false;
            const music = this.sound.add('music');
            music.play({
                volume: 0.25,
                loop: true,
            });
        }
        this.add.image(480, 320, 'jungle').setScale(2);
        this.add.image(400, 50, 'logo');
        this.add.image(180, 450, 'monkey');
        this.add.image(400, 300, 'buttons-menu');

        //START
        const startOption = this.add.zone(310, 100, 180, 90);
        startOption.setOrigin(0);
        startOption.setInteractive();
        startOption.once('pointerdown', () => this.redirectScene('gameScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(startOption);

        //LEVEL
        const levelOption = this.add.zone(310, 200, 180, 90);
        levelOption.setOrigin(0);
        levelOption.setInteractive();
        levelOption.once('pointerdown', () => this.redirectScene('levelScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(levelOption);

        //MODE
        const modeOption = this.add.zone(310, 305, 180, 90);
        modeOption.setOrigin(0);
        modeOption.setInteractive();
        modeOption.once('pointerdown', () => this.redirectScene('modeScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(modeOption);

        //CONTROLS
        const controlsOption = this.add.zone(310, 410, 180, 90);
        controlsOption.setOrigin(0);
        controlsOption.setInteractive();
        controlsOption.once('pointerdown', () => this.redirectScene('controlsScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(controlsOption);

        this.add.text(520, 400, 'Level: ' + levelName, {fontSize: '32px', fill: '#fff'});
        this.add.text(520, 460, 'Mode: ' + modeName, {fontSize: '32px', fill: '#fff'});
    }

    redirectScene(sceneName) {
        this.scene.start(sceneName);
    }
}

class Level extends Phaser.Scene {
    constructor() {
        super('levelScene');
    }
    preload() {

    }

    create() {
        this.add.image(480, 320, 'jungle').setScale(2);
        this.add.image(400, 50, 'logo');
        this.add.image(180, 450, 'monkey');
        this.add.image(400, 300, 'buttons-level');

        //EASY
        const easyOption = this.add.zone(310, 100, 180, 90);
        easyOption.setOrigin(0);
        easyOption.setInteractive();
        easyOption.once('pointerdown', () => this.changeLevel(1));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(easyOption);

        //MEDIUM
        const mediumOption = this.add.zone(310, 200, 180, 90);
        mediumOption.setOrigin(0);
        mediumOption.setInteractive();
        mediumOption.once('pointerdown', () => this.changeLevel(2));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(mediumOption);

        //HARD
        const hardOption = this.add.zone(310, 305, 180, 90);
        hardOption.setOrigin(0);
        hardOption.setInteractive();
        hardOption.once('pointerdown', () => this.changeLevel(3));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(hardOption);

        //BACK
        const backOption = this.add.zone(310, 410, 180, 90);
        backOption.setOrigin(0);
        backOption.setInteractive();
        backOption.once('pointerdown', () => this.redirectScene('menuScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(backOption);
    }

    redirectScene(sceneName) {
        this.scene.start(sceneName);
    }

    changeLevel(newLevel) {
        level = newLevel;
        levelName = arrayLevels[level-1];
        this.redirectScene('menuScene');
    }
    
}

class Mode extends Phaser.Scene {
    constructor() {
        super('modeScene');
    }
    preload() {

    }

    create() {
        this.add.image(480, 320, 'jungle').setScale(2);
        this.add.image(400, 50, 'logo');
        this.add.image(180, 450, 'monkey');
        this.add.image(400, 300, 'buttons-mode');

        //1 PLAYER
        const onePlayerOption = this.add.zone(310, 150, 180, 90);
        onePlayerOption.setOrigin(0);
        onePlayerOption.setInteractive();
        onePlayerOption.once('pointerdown', () => this.changeMode(1));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(onePlayerOption);

        //2 PLAYERS
        const twoPlayerOption = this.add.zone(310, 250, 180, 90);
        twoPlayerOption.setOrigin(0);
        twoPlayerOption.setInteractive();
        twoPlayerOption.once('pointerdown', () => this.changeMode(2));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(twoPlayerOption);

        //BACK
        const backOption = this.add.zone(310, 355, 180, 90);
        backOption.setOrigin(0);
        backOption.setInteractive();
        backOption.once('pointerdown', () => this.redirectScene('menuScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(backOption);

    }

    redirectScene(sceneName) {
        this.scene.start(sceneName);
    }

    changeMode(newMode) {
        playerQuantity = newMode;
        modeName = arrayModes[playerQuantity-1];
        this.redirectScene('menuScene');
    }
    
}

class Controls extends Phaser.Scene {
    constructor() {
        super('controlsScene');
    }
    preload() {

    }

    create() {
        this.add.image(480, 320, 'jungle').setScale(2);
        this.add.image(400, 50, 'logo');
        this.add.image(180, 450, 'monkey');
        this.add.image(200, 505, 'p1Text');
        this.add.image(600, 505, 'p2Text');
        this.add.image(200, 350, 'controlsPlayer1');
        this.add.image(600, 350, 'controlsPlayer2');

        const backOption = this.add.zone(0, 0, 800, 530);
        backOption.setOrigin(0);
        backOption.setInteractive();
        backOption.once('pointerdown', () => this.redirectScene('menuScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(backOption);
    }

    redirectScene(sceneName){
        this.scene.start(sceneName);
    }
}

class EndGame extends Phaser.Scene {
    constructor() {
        super('endScene');
    }
    preload() {
    }

    create() {
        this.add.image(480, 320, 'jungle').setScale(2);
        this.add.image(400, 50, 'logo');
        this.add.image(180, 450, 'monkey');

        this.add.text(100, 150, 'Player 1: ' + player.score + ' Points', {fontSize: '32px', fill: '#fff'});
        if (playerQuantity == 2){
            this.add.text(100, 250, 'Player 2: ' + secondPlayer.score + ' Points', {fontSize: '32px', fill: '#fff'});
        }

        this.add.text(400, 360, 'Level: ' + levelName, {fontSize: '32px', fill: '#fff'});
        this.add.text(400, 400, 'Mode: ' + modeName, {fontSize: '32px', fill: '#fff'});
        
        const backOption = this.add.zone(0, 0, 800, 530);
        backOption.setOrigin(0);
        backOption.setInteractive();
        backOption.once('pointerdown', () => this.redirectScene('menuScene'));
        //this.add.graphics().lineStyle(2, 0xff0000).strokeRectShape(backOption);
    }

    redirectScene(sceneName){
        this.scene.start(sceneName);
    }

}

const config = {
        type: Phaser.AUTO,
        width: 800,
        height: 530,
        scene: [Menu, MainScene, Level, Mode, Controls, EndGame],
        scale: {
        mode: Phaser.Scale.FIT
    },physics: {
		default: 'arcade',
		arcade: {
			debug: false,
			gravity: {
				y: 300,
			},
		},
	},
};

new Phaser.Game(config);