// 缠论分型背驰识别技能
// 版本：1.0.0
// 功能：缠论分型和背驰自动识别

const { isTopFractal, isBottomFractal, findAllFractals } = require('./fractal.js');
const { calculateMACD, calculateMACDArea, findTopDivergence, findBottomDivergence, findAllDivergence } = require('./divergence.js');

/**
 * 缠论分析主函数
 * @param {Array} klines K 线数据 [{high, low, close, open}]
 * @returns {Object} 分析结果 { fractals: {}, divergence: {} }
 */
function analyze(klines) {
  // 1. 识别分型
  const fractals = findAllFractals(klines);
  
  // 2. 识别背驰
  const divergence = findAllDivergence(klines);
  
  return {
    fractals,
    divergence,
    summary: {
      topFractals: fractals.topFractals.length,
      bottomFractals: fractals.bottomFractals.length,
      topDivergences: divergence.topDivergences.length,
      bottomDivergences: divergence.bottomDivergences.length
    }
  };
}

/**
 * 生成交易信号
 * @param {Object} analysis 分析结果
 * @returns {Array} 交易信号列表
 */
function generateSignals(analysis) {
  const signals = [];
  
  // 底背驰 = 买入信号
  analysis.divergence.bottomDivergences.forEach(d => {
    signals.push({
      type: 'BUY',
      reason: '底背驰',
      index: d.index,
      confidence: 'HIGH',
      description: `底背驰 - 价格 ${d.price1}→${d.price2}, MACD 面积 ${d.area1}→${d.area2}`
    });
  });
  
  // 顶背驰 = 卖出信号
  analysis.divergence.topDivergences.forEach(d => {
    signals.push({
      type: 'SELL',
      reason: '顶背驰',
      index: d.index,
      confidence: 'HIGH',
      description: `顶背驰 - 价格 ${d.price1}→${d.price2}, MACD 面积 ${d.area1}→${d.area2}`
    });
  });
  
  return signals;
}

module.exports = {
  // 核心函数
  analyze,
  generateSignals,
  
  // 分型函数
  isTopFractal,
  isBottomFractal,
  findAllFractals,
  
  // 背驰函数
  calculateMACD,
  calculateMACDArea,
  findTopDivergence,
  findBottomDivergence,
  findAllDivergence
};

// 命令行测试
if (require.main === module) {
  console.log('🧪 缠论分型背驰技能测试\n');
  
  // 生成测试数据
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
  
  // 分析
  const result = analyze(testKlines);
  
  console.log('分析结果：');
  console.log(`  顶分型：${result.summary.topFractals} 个`);
  console.log(`  底分型：${result.summary.bottomFractals} 个`);
  console.log(`  顶背驰：${result.summary.topDivergences} 个`);
  console.log(`  底背驰：${result.summary.bottomDivergences} 个`);
  
  // 生成信号
  const signals = generateSignals(result);
  console.log(`\n交易信号：${signals.length} 个`);
  signals.forEach(s => {
    console.log(`  ${s.type} - ${s.reason} - ${s.confidence}`);
  });
  
  console.log('\n✅ 测试完成');
}
