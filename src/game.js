// 主游戏文件 - Poker Derby
const config = {
    type: Phaser.CANVAS, // 强制使用Canvas渲染
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#87CEEB', // 天蓝色背景
    scene: GameScene,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    render: {
        pixelArt: false,
        antialias: true,
        transparent: false
    },
    dom: {
        createContainer: true
    }
};

// 等待DOM加载完成后创建游戏
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM已加载，开始创建游戏...');
    console.log('Phaser版本:', Phaser.VERSION);
    console.log('游戏容器:', document.getElementById('game-container'));
    
    // 检查Phaser是否已加载
    if (typeof Phaser === 'undefined') {
        console.error('Phaser库未加载！');
        return;
    }
    
    // 检查GameScene是否已定义
    if (typeof GameScene === 'undefined') {
        console.error('GameScene类未定义！');
        return;
    }
    
    try {
        // 创建游戏实例
        const game = new Phaser.Game(config);
        console.log('🎰 Poker Derby 游戏已启动！');
        console.log('🎮 点击"抽卡"按钮开始游戏');
        console.log('🏇 根据花色驱动马匹前进：♠黑桃 ♥红心 ♦方块 ♣梅花');
        
        // 添加游戏实例到全局变量以便调试
        window.game = game;
        
    } catch (error) {
        console.error('游戏启动失败:', error);
    }
});

// 游戏启动后的初始化
window.addEventListener('load', () => {
    console.log('页面完全加载完成');
}); 