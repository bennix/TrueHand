# TrueHand

[首页](https://bennix.github.io/TrueHand/) · [操控 3D 手](https://bennix.github.io/TrueHand/app/) · [指间转笔](https://bennix.github.io/TrueHand/app/#Spin) · [30 秒动画](TrueHand-30s.mp4)

使用支持 WebGL 2 的浏览器，分别调节五指和手腕，或切换预设手势。小珠、硬币和细笔使用预设接触形变，未实现任意物体的物理抓取。

## 人体运动模拟

打开[中文数字人](https://bennix.github.io/TrueHand/motion/)或[直接查看转笔](https://bennix.github.io/TrueHand/motion/#Spin)。选择移动和动作，展开「手势与手指控制」调节双手。选择「肌肉」或「骨骼」查看解剖层，再次点击返回外观层。

在[胸部软组织](https://bennix.github.io/TrueHand/motion/#Chest)下选择「躯干特写」，调节柔顺度与阻尼。曲线显示近四秒相对胸廓的上下位移。该运动模型只用于成年虚构角色的动画展示，未经真人测量验证。

[素材与许可](https://bennix.github.io/TrueHand/motion/credits.html)列出了改编来源、修改内容和共享条件。重定向的肌肉与骨骼模型沿用署名－相同方式共享 4.0 国际许可。网页动力学包含 NatuPy 的运动支撑模型与参数，具体许可见链接。

## 转笔

选择「转笔」即开始循环。可切换 0.25 至 2 倍速、暂停、拖动进度和调整手腕。双击画面可恢复视角。「细笔」保留原有的三指握笔。

动作取自本地运行 [Jiayi Weng 的转笔策略](https://github.com/Trinkle23897/beating-neural-nets/tree/main/unitree) 和 [Unitree Dex5-S](https://github.com/unitreerobotics/unitree_dex5s_pen_spin) 场景的稳态仿真。按 TrueHand 的人手尺寸重求关节角和接触位置，驱动 15 节指骨和皮肤形变。笔长 230 mm、直径 16 mm，原速每圈约 1.92 秒。浏览器插值播放拟合后的轨迹，不模拟随机落笔或受扰动后的重新抓取。

## 本地运行

本地预览可在仓库根目录运行 `python3 -m http.server 8080`，然后访问 http://localhost:8080/ 。

手部基础网格来自 Blender Studio Human Base Meshes v1.4.1（CC0）。Three.js 许可见 [THIRD_PARTY.txt](THIRD_PARTY.txt)。
