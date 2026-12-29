# TrueHand

[首页](https://bennix.github.io/TrueHand/) · [操控 3D 手](https://bennix.github.io/TrueHand/app/) · [指间转笔](https://bennix.github.io/TrueHand/app/#Spin) · [30 秒动画](TrueHand-30s.mp4)

使用支持 WebGL 2 的浏览器，分别调节五指和手腕，或切换预设手势。小珠、硬币和细笔使用预设接触形变，未实现任意物体的物理抓取。

## 转笔

选择「转笔」即开始循环。可切换 0.25 至 2 倍速、暂停、拖动进度和调整手腕。双击画面可恢复视角。「细笔」保留原有的三指握笔。

动作取自本地运行 [Jiayi Weng 的转笔策略](https://github.com/Trinkle23897/beating-neural-nets/tree/main/unitree) 和 [Unitree Dex5-S](https://github.com/unitreerobotics/unitree_dex5s_pen_spin) 场景的稳态仿真。按 TrueHand 的人手尺寸重求关节角和接触位置，驱动 15 节指骨和皮肤形变。笔长 230 mm、直径 16 mm，原速每圈约 1.92 秒。浏览器插值播放拟合后的轨迹，不模拟随机落笔或受扰动后的重新抓取。

## 本地运行

本地预览可在仓库根目录运行 `python3 -m http.server 8080`，然后访问 http://localhost:8080/ 。

手部基础网格来自 Blender Studio Human Base Meshes v1.4.1（CC0）。Three.js 许可见 [THIRD_PARTY.txt](THIRD_PARTY.txt)。
