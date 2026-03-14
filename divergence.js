// 缠论背驰识别算法
// 功能：识别顶背驰和底背驰

const { findAllFractals } = require('./fractal.js');

/**
 * 计算 MACD（简化版）
 * @param {Array} klines K 线数据
 * @param {Number} fast 快线周期（默认 12）
 * @param {Number} slow 慢线周期（默认 26）
 * @param {Number} signal 信号线周期（默认 9）
 * @returns {Array} MACD 数据 [{dif, dea, macd}]
 */
function calculateMACD(klines, fast = 12, slow = 26, signal = 9) {
  if (klines.length < slow + signal) return [];
  
  const closes = klines.map(k => k.close);
  const result = [];
  
  // 计算 EMA
  function ema(data, period) {
    const k = 2 / (period + 1);
    let ema = data[0];
    const result = [ema];
    for (let i = 1; i < data.length; i++) {
      ema = data[i] * k + ema * (1 - k);
      result.push(ema);
    }
    return result;
  }
  
  const emaFast = ema(closes, fast);
  const emaSlow = ema(closes, slow);
  
  // 计算 DIF
  const dif = emaFast.map((ef, i) => ef - emaSlow[i]);
  
  // 计算 DEA（DIF 的 EMA）
  const dea = ema(dif, signal);
  
  // 计算 MACD 柱
  const macd = dif.map((d, i) => (d - dea[i]) * 2);
  
  // 组装结果
  for (let i = signal - 1; i < klines.length; i++) {
    result.push({
      dif: dif[i],
      dea: dea[i],
      macd: macd[i],
      index: i
    });
  }
  
  return result;
}

/**
 * 计算 MACD 面积（红绿柱面积）
 * @param {Array} macdData MACD 数据
 * @param {Number} start 起始索引
 * @param {Number} end 结束索引
 * @returns {Number} 面积（绝对值累加）
 */
function calculateMACDArea(macdData, start, end) {
  let area = 0;
  for (let i = start; i <= end && i < macdData.length; i++) {
    area += Math.abs(macdData[i].macd);
  }
  return area;
}

/**
 * 顶背驰识别
 * @param {Array} klines K 线数据
 * @param {Array} topFractals 顶分型列表
 * @param {Array} macdData MACD 数据
 * @returns {Array} 顶背驰信号 [{index, price1, price2, area1, area2}]
 */
function findTopDivergence(klines, topFractals, macdData) {
  const divergences = [];
  
  if (topFractals.length < 2) return divergences;
  
  // 比较相邻两个顶分型
  for (let i = 1; i < topFractals.length; i++) {
    const prev = topFractals[i - 1];
    const curr = topFractals[i];
    
    // 价格创新高
    if (curr.high > prev.high) {
      // 计算两个顶分型之间的 MACD 面积
      const area1 = calculateMACDArea(macdData, prev.index, curr.index - 1);
      const area2 = calculateMACDArea(macdData, curr.index, curr.index + 5);
      
      // MACD 面积减小 = 顶背驰
      if (area2 < area1 * 0.8) {  // 面积减少 20% 以上
        divergences.push({
          type: 'top',
          index: curr.index,
          price1: prev.high,
          price2: curr.high,
          area1: area1.toFixed(2),
          area2: area2.toFixed(2),
          signal: '顶背驰 - 卖出信号'
        });
      }
    }
  }
  
  return divergences;
}

/**
 * 底背驰识别
 * @param {Array} klines K 线数据
 * @param {Array} bottomFractals 底分型列表
 * @param {Array} macdData MACD 数据
 * @returns {Array} 底背驰信号
 */
function findBottomDivergence(klines, bottomFractals, macdData) {
  const divergences = [];
  
  if (bottomFractals.length < 2) return divergences;
  
  // 比较相邻两个底分型
  for (let i = 1; i < bottomFractals.length; i++) {
    const prev = bottomFractals[i - 1];
    const curr = bottomFractals[i];
    
    // 价格创新低
    if (curr.low < prev.low) {
      // 计算两个底分型之间的 MACD 面积
      const area1 = calculateMACDArea(macdData, prev.index, curr.index - 1);
      const area2 = calculateMACDArea(macdData, curr.index, curr.index + 5);
      
      // MACD 面积减小 = 底背驰
      if (area2 < area1 * 0.8) {  // 面积减少 20% 以上
        divergences.push({
          type: 'bottom',
          index: curr.index,
          price1: prev.low,
          price2: curr.low,
          area1: area1.toFixed(2),
          area2: area2.toFixed(2),
          signal: '底背驰 - 买入信号'
        });
      }
    }
  }
  
  return divergences;
}

/**
 * 查找所有背驰信号
 * @param {Array} klines K 线数据
 * @returns {Object} { topDivergences: [], bottomDivergences: [] }
 */
function findAllDivergence(klines) {
  // 1. 查找分型
  const { topFractals, bottomFractals } = findAllFractals(klines);
  
  // 2. 计算 MACD
  const macdData = calculateMACD(klines);
  
  // 3. 查找背驰
  const topDivergences = findTopDivergence(klines, topFractals, macdData);
  const bottomDivergences = findBottomDivergence(klines, bottomFractals, macdData);
  
  return { topDivergences, bottomDivergences };
}

// 导出模块
module.exports = {
  calculateMACD,
  calculateMACDArea,
  findTopDivergence,
  findBottomDivergence,
  findAllDivergence
};

// 测试代码
if (require.main === module) {
  console.log('🧪 缠论背驰算法测试\n');
  
  // 生成测试数据（上涨趋势 + 背驰）
  const testKlines = [];
  let price = 10;
  for (let i = 0; i < 50; i++) {
    const change = (Math.random() - 0.45) * 2;
    const close = price + change;
    const high = Math.max(price, close) + Math.random() * 0.5;
    const low = Math.min(price, close) - Math.random() * 0.5;
    testKlines.push({ high, low, close, open: price });
    price = close;
  }
  
  // 手动制造背驰形态
  // 第一个高点
  testKlines[20] = { high: 15, low: 13, close: 14, open: 13.5 };
  // 第二个高点（更高）
  testKlines[35] = { high: 16, low: 14, close: 15, open: 14.5 };
  
  const { topDivergences, bottomDivergences } = findAllDivergence(testKlines);
  
  console.log('识别结果：');
  console.log(`  顶背驰：${topDivergences.length} 个`);
  topDivergences.forEach(d => {
    console.log(`    - 索引 ${d.index}: 价格 ${d.price1}→${d.price2}, MACD 面积 ${d.area1}→${d.area2}`);
    console.log(`      信号：${d.signal}`);
  });
  
  console.log(`\n  底背驰：${bottomDivergences.length} 个`);
  bottomDivergences.forEach(d => {
    console.log(`    - 索引 ${d.index}: 价格 ${d.price1}→${d.price2}, MACD 面积 ${d.area1}→${d.area2}`);
    console.log(`      信号：${d.signal}`);
  });
  
  console.log('\n✅ 测试完成');
}
