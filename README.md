# 🎰 Poker Derby - 赛马扑克

一款基于Phaser 3框架开发的H5小游戏，结合了扑克牌和赛马的趣味玩法。

## 🎮 游戏特色

- **纯代码渲染**：无需外部图片资源，所有视觉元素都用Phaser图形API绘制
- **5x6网格赛道**：5列赛道，6行进度，清晰直观
- **检查点机制**：右侧竖排5张检查点牌，触发时惩罚对应马匹
- **流畅动画**：马匹移动、翻牌效果都有精美的动画
- **响应式设计**：适配不同屏幕尺寸

## 🎯 游戏规则

1. **初始布局**：
   - 5x6网格赛道（5列，6行）
   - 右侧竖排5张检查点牌（背面朝上）
   - 底部4张A作为起点（♠♥♦♣）
   - 剩余43张牌为抽牌堆

2. **游戏流程**：
   - 点击"抽卡"按钮抽取扑克牌
   - 根据花色驱动对应马匹前进1格
   - 当所有马匹超过检查点时，自动翻开检查点牌
   - 根据翻开花色惩罚对应马匹（后退1格）

3. **胜利条件**：
   - 任意马匹到达第6格（终点）即可获胜

## 🚀 快速开始

1. **直接运行**：
   ```bash
   # 使用任何HTTP服务器
   python -m http.server 8000
   # 或
   npx serve .
   ```

2. **打开浏览器**：
   ```
   http://localhost:8000
   ```

## 📁 项目结构

```
poker-derby/
├── index.html          # 主HTML文件
├── src/
│   ├── utils.js        # 工具函数（绘图功能）
│   ├── GameScene.js    # 游戏场景逻辑
│   └── game.js         # 主游戏配置
└── README.md           # 项目说明
```

## 🛠️ 技术栈

- **Phaser 3.60.0**：HTML5游戏框架
- **纯JavaScript**：无需构建工具
- **Canvas渲染**：高性能图形绘制
- **Tween动画**：流畅的过渡效果

## 🎨 视觉设计

### 颜色方案
- **牌背**：深蓝(#1E3F73) + 浅蓝(#2A5699)
- **牌面**：红黑双色系统
- **赛道**：灰色(#7E8B92)
- **马匹**：黑/红/蓝/绿四色

### 动画效果
- **马匹移动**：缓动动画（500ms）
- **翻牌效果**：Y轴旋转动画（400ms）
- **胜利特效**：闪烁文字 + 色彩渐变

## 🎯 核心功能

### 游戏状态管理
```javascript
const gameState = {
    horses: {
        spade: { position: 0, object: null },
        heart: { position: 0, object: null },
        diamond: { position: 0, object: null },
        club: { position: 0, object: null }
    },
    checkpoints: [...],
    deck: [],
    gameWon: false
};
```

### 关键函数
- `drawCard()`：抽牌并触发马匹移动
- `moveHorse(suit)`：驱动指定花色马匹移动
- `checkCheckpoints()`：检查并执行惩罚机制
- `flipCheckpoint(index)`：翻开指定检查点牌
- `checkWinCondition()`：胜利检测

## 🎮 游戏截图

游戏包含以下主要界面元素：
- 5x6网格赛道
- 右侧检查点牌（5张）
- 底部马匹起始位置
- 抽牌按钮和牌堆显示
- 当前抽牌显示区域

## 🚀 部署说明

游戏可直接部署到任何静态文件服务器：
- GitHub Pages
- Netlify
- Vercel
- 本地HTTP服务器

## 📝 开发说明

如需修改游戏：
1. 编辑 `src/GameScene.js` 修改游戏逻辑
2. 编辑 `src/utils.js` 修改绘图功能
3. 编辑 `index.html` 修改界面样式

## 🎉 许可证

MIT License - 可自由使用和修改 