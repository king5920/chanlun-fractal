# ChanLun Fractal - 缠论分型背驰识别

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenClaw Skill](https://img.shields.io/badge/OpenClaw-Skill-blue)](https://clawdhub.com)

缠论分型和背驰自动识别算法，支持顶分型、底分型、顶背驰、底背驰识别。

## 🎯 功能特点

- ✅ **顶分型识别** - 自动检测 K 线图中的顶分型
- ✅ **底分型识别** - 自动检测 K 线图中的底分型
- ✅ **顶背驰识别** - 识别顶部背驰（卖出信号）
- ✅ **底背驰识别** - 识别底部背驰（买入信号）
- ✅ **MACD 自动计算** - 内置 MACD 指标计算
- ✅ **交易信号生成** - 基于分析结果生成买卖信号

## 📦 安装

### 方式 1：通过 ClawdHub（推荐）
```bash
npx clawdhub install chanlun-fractal
```

### 方式 2：从 GitHub 安装
```bash
git clone https://github.com/YOUR_USERNAME/chanlun-fractal.git
cd chanlun-fractal
```

## 🚀 使用

### 基本用法
```javascript
const chanlun = require('./src/index.js');

// K 线数据
const klines = [
  { high: 10, low: 9, close: 9.5, open: 9.2 },
  { high: 9.5, low: 8.5, close: 9, open: 9.5 },
  { high: 9.2, low: 8.8, close: 9.1, open: 9 },
  // ... 更多 K 线（建议至少 30 根）
];

// 分析
const result = chanlun.analyze(klines);
console.log(result);

// 生成交易信号
const signals = chanlun.generateSignals(result);
console.log(signals);
```

### API 参考

#### `analyze(klines)`
分析 K 线数据，返回分型和背驰结果。

**参数**：
- `klines` (Array): K 线数据数组，每根 K 线包含 `{high, low, close, open}`

**返回**：
```javascript
{
  topFractals: [/* 顶分型位置 */],
  bottomFractals: [/* 底分型位置 */],
  topDivergence: [/* 顶背驰位置 */],
  bottomDivergence: [/* 底背驰位置 */]
}
```

#### `generateSignals(analysis)`
根据分析结果生成交易信号。

**参数**：
- `analysis` (Object): `analyze()` 返回的分析结果

**返回**：
```javascript
[
  { type: 'buy', position: 10, strength: 'strong' },
  { type: 'sell', position: 25, strength: 'medium' }
]
```

#### `isTopFractal(klines, i)`
判断指定位置是否为顶分型。

#### `isBottomFractal(klines, i)`
判断指定位置是否为底分型。

#### `findAllFractals(klines)`
查找所有分型（顶分型 + 底分型）。

#### `findAllDivergence(klines)`
查找所有背驰（顶背驰 + 底背驰）。

## 📊 示例输出

```
=== 缠论分析结果 ===
顶分型位置：[5, 12, 28]
底分型位置：[3, 10, 25]
顶背驰位置：[28]
底背驰位置：[25]

=== 交易信号 ===
[买入信号] 位置：25, 强度：强
[卖出信号] 位置：28, 强度：中
```

## ⚠️ 注意事项

1. **数据要求**：至少需要 30 根 K 线才能获得准确结果
2. **背驰判断**：需要至少 2 个同向分型才能判断背驰
3. **信号确认**：建议结合其他指标（如成交量、均线）确认
4. **风险控制**：务必设置止损，建议止损位为买入价下方 3-5%

## 📁 项目结构

```
chanlun-fractal/
├── src/
│   ├── index.js          # 主入口
│   ├── fractal.js        # 分型识别算法
│   ├── divergence.js     # 背驰识别算法
│   └── macd.js           # MACD 计算
├── tests/
│   └── test.js           # 测试文件
├── SKILL.md              # ClawdHub 技能配置
├── skill.json            # 技能元数据
├── package.json          # NPM 配置
├── README.md             # 本文件
└── LICENSE               # MIT 许可证
```

## 🧪 测试

```bash
node tests/test.js
```

## 📝 更新日志

### v1.0.0 (2026-03-14)
- 🎉 初版发布
- ✅ 分型识别算法
- ✅ 背驰识别算法
- ✅ MACD 自动计算
- ✅ 交易信号生成

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 👤 作者

- **小西** - 私人股票交易策略分析师
- GitHub: [@king5920](https://github.com/king5920)

## 🔗 相关链接

- [ClawdHub](https://clawdhub.com) - 技能市场
- [OpenClaw](https://openclaw.ai) - AI 代理框架
- [缠论基础](https://zh.wikipedia.org/wiki/缠中说禅) - 维基百科

---

**免责声明**：本工具仅供学习和研究使用，不构成投资建议。股市有风险，投资需谨慎。
