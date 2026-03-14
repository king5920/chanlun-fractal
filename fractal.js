// 缠论分型识别算法
// 功能：识别顶分型和底分型

/**
 * 顶分型识别
 * @param {Array} klines K 线数据，每个元素包含 {high, low, close, open}
 * @param {Number} i 当前 K 线索引
 * @returns {Boolean} 是否为顶分型
 */
function isTopFractal(klines, i) {
  if (i < 1 || i >= klines.length - 1) return false;
  
  const prev = klines[i-1];
  const cur = klines[i];
  const next = klines[i+1];
  
  // 顶分型：中间 K 线高点最高，低点也最高
  const isHighFractal = cur.high > prev.high && cur.high > next.high;
  const isLowFractal = cur.low > prev.low && cur.low > next.low;
  
  return isHighFractal && isLowFractal;
}

/**
 * 底分型识别
 * @param {Array} klines K 线数据
 * @param {Number} i 当前 K 线索引
 * @returns {Boolean} 是否为底分型
 */
function isBottomFractal(klines, i) {
  if (i < 1 || i >= klines.length - 1) return false;
  
  const prev = klines[i-1];
  const cur = klines[i];
  const next = klines[i+1];
  
  // 底分型：中间 K 线低点最低，高点也最低
  const isHighFractal = cur.high < prev.high && cur.high < next.high;
  const isLowFractal = cur.low < prev.low && cur.low < next.low;
  
  return isHighFractal && isLowFractal;
}

/**
 * 查找所有分型
 * @param {Array} klines K 线数据
 * @returns {Object} { topFractals: [], bottomFractals: [] }
 */
function findAllFractals(klines) {
  const topFractals = [];
  const bottomFractals = [];
  
  for (let i = 1; i < klines.length - 1; i++) {
    if (isTopFractal(klines, i)) {
      topFractals.push({ index: i, type: 'top', ...klines[i] });
    }
    if (isBottomFractal(klines, i)) {
      bottomFractals.push({ index: i, type: 'bottom', ...klines[i] });
    }
  }
  
  return { topFractals, bottomFractals };
}

// 导出模块
module.exports = {
  isTopFractal,
  isBottomFractal,
  findAllFractals
};

// 测试代码（直接运行时执行）
if (require.main === module) {
  console.log('🧪 缠论分型算法测试\n');
  
  // 测试数据
  const testKlines = [
    { high: 10, low: 9, close: 9.5, open: 9.2 },
    { high: 11, low: 10, close: 10.8, open: 10.2 },  // 顶分型
    { high: 10.5, low: 9.5, close: 9.8, open: 10.3 },
    { high: 9, low: 8, close: 8.5, open: 8.8 },
    { high: 8.5, low: 7, close: 7.5, open: 8.2 },    // 底分型
    { high: 9, low: 7.5, close: 8.8, open: 7.8 },
    { high: 10, low: 8.5, close: 9.5, open: 9.0 },
  ];
  
  console.log('测试 K 线数据：');
  testKlines.forEach((k, i) => {
    console.log(`  ${i}: H${k.high} L${k.low} C${k.close}`);
  });
  
  const { topFractals, bottomFractals } = findAllFractals(testKlines);
  
  console.log('\n识别结果：');
  console.log(`  顶分型：${topFractals.length} 个`);
  topFractals.forEach(f => {
    console.log(`    - 索引 ${f.index}: H${f.high} L${f.low}`);
  });
  
  console.log(`\n  底分型：${bottomFractals.length} 个`);
  bottomFractals.forEach(f => {
    console.log(`    - 索引 ${f.index}: H${f.high} L${f.low}`);
  });
  
  console.log('\n✅ 测试完成');
}
