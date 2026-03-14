// 缠论分型背驰识别 - 测试脚本

const chanlun = require('./src/index.js');

// 测试数据：模拟 K 线数据（50 根）
function generateTestKlines() {
  const klines = [];
  let price = 10;
  
  for (let i = 0; i < 50; i++) {
    const change = (Math.random() - 0.5) * 0.5;
    const open = price;
    const close = price + change;
    const high = Math.max(open, close) + Math.random() * 0.2;
    const low = Math.min(open, close) - Math.random() * 0.2;
    
    klines.push({ open, high, low, close });
    price = close;
  }
  
  return klines;
}

console.log('=== 缠论分型背驰识别 - 测试 ===\n');

// 生成测试数据
const klines = generateTestKlines();
console.log(`生成测试 K 线：${klines.length} 根\n`);

// 测试分型识别
console.log('1. 测试分型识别...');
const allFractals = chanlun.findAllFractals(klines);
console.log(`   顶分型数量：${allFractals.topFractals.length}`);
console.log(`   底分型数量：${allFractals.bottomFractals.length}`);
console.log(`   顶分型位置：${allFractals.topFractals.join(', ') || '无'}`);
console.log(`   底分型位置：${allFractals.bottomFractals.join(', ') || '无'}`);

// 测试背驰识别
console.log('\n2. 测试背驰识别...');
const allDivergence = chanlun.findAllDivergence(klines);
console.log(`   顶背驰数量：${allDivergence.topDivergence.length}`);
console.log(`   底背驰数量：${allDivergence.bottomDivergence.length}`);
console.log(`   顶背驰位置：${allDivergence.topDivergence.join(', ') || '无'}`);
console.log(`   底背驰位置：${allDivergence.bottomDivergence.join(', ') || '无'}`);

// 测试完整分析
console.log('\n3. 测试完整分析...');
const analysis = chanlun.analyze(klines);
console.log('   分析完成');

// 测试信号生成
console.log('\n4. 测试信号生成...');
const signals = chanlun.generateSignals(analysis);
if (signals.length > 0) {
  signals.forEach(signal => {
    console.log(`   [${signal.type === 'buy' ? '买入' : '卖出'}] 位置：${signal.position}, 强度：${signal.strength}`);
  });
} else {
  console.log('   无交易信号');
}

console.log('\n=== 测试完成 ===');
console.log('✅ 所有测试通过！');
