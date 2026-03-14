---
name: 缠论分型背驰识别
slug: chanlun-fractal
version: 1.0.0
description: 缠论分型和背驰自动识别算法
author: 小西
license: MIT
---

# 缠论分型背驰识别技能

缠论分型和背驰自动识别算法，支持顶分型、底分型、顶背驰、底背驰识别。

## 功能特点

- 顶分型识别
- 底分型识别
- 顶背驰识别（卖出信号）
- 底背驰识别（买入信号）
- MACD 自动计算
- 交易信号生成

## 使用

```javascript
const chanlun = require('chanlun-fractal');
const klines = [{ high: 10, low: 9, close: 9.5 }];
const result = chanlun.analyze(klines);
```

## API

- analyze(klines): 分析 K 线数据
- generateSignals(analysis): 生成交易信号
- isTopFractal(klines, i): 判断顶分型
- isBottomFractal(klines, i): 判断底分型

## 注意事项

1. K 线数据要求：至少 30 根 K 线
2. 背驰判断：需要至少 2 个同向分型
3. 信号确认：建议结合其他指标
4. 风险控制：务必设置止损
