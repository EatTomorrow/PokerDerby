// 游戏场景类
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        
        this.gameState = {
            horses: {
                spade: { position: 0, object: null },
                heart: { position: 0, object: null },
                diamond: { position: 0, object: null },
                club: { position: 0, object: null }
            },
            checkpoints: [
                { position: 1, card: null, flipped: false, object: null },
                { position: 2, card: null, flipped: false, object: null },
                { position: 3, card: null, flipped: false, object: null },
                { position: 4, card: null, flipped: false, object: null },
                { position: 5, card: null, flipped: false, object: null }
            ],
            deck: [],
            currentCard: null,
            gameWon: false
        };
        
        this.utils = null;
        this.drawButton = null;
    }

    create() {
        console.log('GameScene.create() 被调用');
        
        try {
            this.utils = new GameUtils(this);
            console.log('GameUtils 初始化成功');
            
            // 创建背景
            const background = this.add.graphics();
            background.fillStyle(0x87CEEB, 1);
            background.fillRect(0, 0, 800, 600);
            console.log('背景绘制成功');
            
            // 绘制5x7网格
            this.drawGrid();
            console.log('网格绘制成功');
            
            // 初始化游戏
            this.initializeDeck();
            this.setupCheckpoints();
            this.setupHorses();
            this.setupUI();
            this.bindEvents();
            
            console.log('游戏初始化完成');
            
        } catch (error) {
            console.error('GameScene.create() 错误:', error);
        }
    }

    drawGrid() {
        const grid = this.add.graphics();
        grid.lineStyle(2, 0x7E8B92);
        
        // 绘制7行水平线
        for (let i = 0; i <= 6; i++) {
            grid.moveTo(100, 100 + i * 60);
            grid.lineTo(500, 100 + i * 60);
        }
        
        // 绘制5列垂直线
        for (let i = 0; i <= 4; i++) {
            grid.moveTo(100 + i * 100, 100);
            grid.lineTo(100 + i * 100, 100 + 6 * 60);
        }
        
        grid.strokePath();
        
        // 添加列标签
        const labels = ['♠', '♥', '♦', '♣', '★'];
        labels.forEach((label, i) => {
            this.add.text(100 + i * 100 + 50, 80, label, {
                font: '24px Arial',
                fill: '#333'
            }).setOrigin(0.5);
        });
    }

    initializeDeck() {
        const suits = ['spade', 'heart', 'diamond', 'club'];
        const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        
        this.gameState.deck = [];
        suits.forEach(suit => {
            values.forEach(value => {
                this.gameState.deck.push({ suit, value });
            });
        });
        
        this.shuffleDeck();
        this.distributeCards();
    }

    shuffleDeck() {
        for (let i = this.gameState.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.gameState.deck[i], this.gameState.deck[j]] = 
            [this.gameState.deck[j], this.gameState.deck[i]];
        }
    }

    distributeCards() {
        for (let i = 0; i < 5; i++) {
            this.gameState.checkpoints[i].card = this.gameState.deck.pop();
        }
    }

    setupCheckpoints() {
        // 检查点牌放在最右边，对应中间5行
        for (let i = 0; i < 5; i++) {
            const x = 600;
            const y = 100 + (i + 1) * 60;
            const card = this.utils.createCard(x, y, null, null, true);
            this.gameState.checkpoints[i].object = card;
        }
    }

    setupHorses() {
        const horses = ['spade', 'heart', 'diamond', 'club'];
        horses.forEach((suit, i) => {
            const x = 100 + i * 100 - 30;
            const y = 100 + 6 * 60 - 20;
            const horse = this.utils.createHorse(x, y, suit);
            this.gameState.horses[suit].object = horse;
        });
    }

    setupUI() {
        // 创建抽卡按钮
        this.drawButton = this.add.graphics();
        this.drawButton.fillStyle(0x4CAF50, 1);
        this.drawButton.fillRoundedRect(0, 0, 120, 50, 10);
        this.drawButton.lineStyle(2, 0x45A049);
        this.drawButton.strokeRoundedRect(0, 0, 120, 50, 10);
        
        const buttonText = this.add.text(310, 525, '抽卡', {
            font: '24px Arial',
            fill: '#FFFFFF'
        }).setOrigin(0.5);
        
        this.drawButton.setPosition(250, 500);
        this.drawButton.setInteractive(new Phaser.Geom.Rectangle(0, 0, 120, 50), Phaser.Geom.Rectangle.Contains);
        
        // 创建牌堆显示
        const deckDisplay = this.add.graphics();
        deckDisplay.fillStyle(0x1E3F73, 1);
        deckDisplay.fillRoundedRect(0, 0, 80, 120, 16);
        deckDisplay.lineStyle(2, 0x000000);
        deckDisplay.strokeRoundedRect(0, 0, 80, 120, 16);
        
        const deckText = this.add.text(90, 560, `${this.gameState.deck.length}`, {
            font: '16px Arial',
            fill: '#FFFFFF'
        }).setOrigin(0.5);
        
        deckDisplay.setPosition(50, 500);
    }

    bindEvents() {
        this.drawButton.on('pointerdown', () => {
            this.drawCard();
        });
    }

    drawCard() {
        if (this.gameState.deck.length === 0 || this.gameState.gameWon) {
            return;
        }
        
        const card = this.gameState.deck.pop();
        this.gameState.currentCard = card;
        
        this.showCurrentCard(card);
        this.moveHorse(card.suit);
        this.checkCheckpoints();
        this.checkWinCondition();
        this.updateDeckDisplay();
    }

    showCurrentCard(card) {
        if (this.currentCardObject) {
            this.currentCardObject.destroy();
        }
        
        this.currentCardObject = this.utils.createCard(420, 480, card.value, card.suit, false);
    }

    moveHorse(suit) {
        const horse = this.gameState.horses[suit];
        horse.position++;
        
        const newY = 100 + (5 - horse.position) * 60 - 20;
        
        this.tweens.add({
            targets: horse.object,
            y: newY,
            duration: 500,
            ease: 'Quad.easeOut'
        });
    }

    checkCheckpoints() {
        for (let i = 0; i < this.gameState.checkpoints.length; i++) {
            const checkpoint = this.gameState.checkpoints[i];
            if (checkpoint.flipped) continue;
            
            const allHorsesPastCheckpoint = Object.values(this.gameState.horses)
                .every(horse => horse.position >= checkpoint.position);
            
            if (allHorsesPastCheckpoint) {
                this.flipCheckpoint(i);
            }
        }
    }

    flipCheckpoint(index) {
        const checkpoint = this.gameState.checkpoints[index];
        checkpoint.flipped = true;
        
        this.tweens.add({
            targets: checkpoint.object,
            scaleX: 0,
            duration: 200,
            ease: 'Sine.easeOut',
            onComplete: () => {
                const card = checkpoint.card;
                checkpoint.object.destroy();
                const newCard = this.utils.createCard(
                    checkpoint.object.x, 
                    checkpoint.object.y, 
                    card.value, 
                    card.suit, 
                    false
                );
                checkpoint.object = newCard;
                
                newCard.scaleX = 0;
                this.tweens.add({
                    targets: newCard,
                    scaleX: 1,
                    duration: 200,
                    ease: 'Sine.easeIn',
                    onComplete: () => {
                        this.punishHorse(card.suit);
                    }
                });
            }
        });
    }

    punishHorse(suit) {
        const horse = this.gameState.horses[suit];
        horse.position = Math.max(0, horse.position - 1);
        
        const newY = 100 + (5 - horse.position) * 60 - 20;
        
        this.tweens.add({
            targets: horse.object,
            y: newY,
            duration: 300,
            ease: 'Quad.easeInOut'
        });
    }

    checkWinCondition() {
        for (const [suit, horse] of Object.entries(this.gameState.horses)) {
            if (horse.position >= 6) {
                this.gameWon(suit);
                return;
            }
        }
    }

    gameWon(winningSuit) {
        this.gameState.gameWon = true;
        
        const winText = this.add.text(400, 300, `🎉 ${this.getSuitName(winningSuit)}马获胜！🎉`, {
            font: '32px Arial',
            fill: '#FFD700',
            stroke: '#000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        this.tweens.add({
            targets: winText,
            alpha: 0.5,
            duration: 500,
            yoyo: true,
            repeat: -1
        });
        
        this.drawButton.setInteractive(false);
        this.drawButton.setAlpha(0.5);
    }

    getSuitName(suit) {
        const names = {
            spade: '黑桃',
            heart: '红心',
            diamond: '方块',
            club: '梅花'
        };
        return names[suit];
    }

    updateDeckDisplay() {
        const deckText = this.children.list.find(child => 
            child.type === 'Text' && child.text === this.gameState.deck.length.toString());
        if (deckText) {
            deckText.setText(this.gameState.deck.length.toString());
        }
    }
} 