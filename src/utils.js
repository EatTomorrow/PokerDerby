// 工具函数库 - Poker Derby
class GameUtils {
    constructor(scene) {
        this.scene = scene;
    }

    // 创建扑克牌
    createCard(x, y, value, suit, isBack = false) {
        const card = this.scene.add.graphics();
        card.setPosition(x, y);
        
        // 绘制牌体
        card.fillStyle(0xFFFFFF, 1);
        card.fillRoundedRect(0, 0, 80, 120, 16);
        card.lineStyle(2, 0x000000);
        card.strokeRoundedRect(0, 0, 80, 120, 16);
        
        if (isBack) {
            // 牌背图案
            card.fillStyle(0x1E3F73, 1);
            card.fillRoundedRect(5, 5, 70, 110, 12);
            card.fillStyle(0x2A5699, 1);
            for (let i = 0; i < 6; i++) {
                card.fillCircle(20 + i * 10, 30, 4);
                card.fillCircle(40, 60 + i * 8, 4);
            }
        } else {
            // 牌面文字 - 直接创建Text对象
            const color = (suit === 'heart' || suit === 'diamond') ? 0xFF0000 : 0x000000;
            const suitChar = { spade: '♠', heart: '♥', diamond: '♦', club: '♣' }[suit];
            
            const valueText = this.scene.add.text(x + 15, y + 10, value, {
                font: '20px Arial',
                fill: color === 0xFF0000 ? '#FF0000' : '#000000'
            });
            const suitText = this.scene.add.text(x + 15, y + 35, suitChar, {
                font: '24px Arial',
                fill: color === 0xFF0000 ? '#FF0000' : '#000000'
            });
            
            const centerSuit = this.scene.add.text(x + 40, y + 60, suitChar, {
                font: '40px Arial',
                fill: color === 0xFF0000 ? '#FF0000' : '#000000'
            }).setOrigin(0.5);
        }
        
        return card;
    }

    // 创建马匹标识
    createHorse(x, y, suit) {
        const colors = {
            spade: 0x000000,    // 黑色
            heart: 0xFF3B30,    // 红色
            diamond: 0x007AFF,  // 蓝色
            club: 0x4CD964      // 绿色
        };
        
        const horse = this.scene.add.graphics();
        horse.setPosition(x, y);
        
        // 绘制马体（圆角矩形）
        horse.fillStyle(colors[suit], 1);
        horse.fillRoundedRect(0, 0, 60, 40, 12);
        horse.lineStyle(2, 0xFFFFFF);
        horse.strokeRoundedRect(0, 0, 60, 40, 12);
        
        // 添加花色标志 - 直接创建Text对象，不添加到Graphics
        const suitText = this.scene.add.text(x + 30, y + 20, {
            spade: '♠',
            heart: '♥',
            diamond: '♦',
            club: '♣'
        }[suit], {
            font: '24px Arial',
            fill: '#FFFFFF'
        }).setOrigin(0.5);
        
        console.log(`创建${suit}马，颜色: ${colors[suit].toString(16)}`);
        return horse;
    }

    // 创建抽牌按钮
    createDrawButton() {
        const button = this.scene.add.graphics();
        
        // 绘制按钮背景
        button.fillStyle(0x4CAF50, 1);
        button.fillRoundedRect(0, 0, 120, 50, 10);
        
        // 绘制按钮边框
        button.lineStyle(2, 0x45A049);
        button.strokeRoundedRect(0, 0, 120, 50, 10);
        
        // 添加按钮文字
        const buttonText = this.scene.add.text(60, 25, '抽卡', {
            font: '24px Arial',
            fill: '#FFFFFF'
        }).setOrigin(0.5);
        
        // 将文字添加到按钮组
        button.add(buttonText);
        
        // 设置按钮位置
        button.setPosition(250, 500);
        
        // 设置交互区域
        button.setInteractive(new Phaser.Geom.Rectangle(0, 0, 120, 50), Phaser.Geom.Rectangle.Contains);
        
        console.log('抽卡按钮创建成功');
        return button;
    }
} 