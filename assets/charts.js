(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart 1: Policy Trend ---
  var chart1 = echarts.init(document.getElementById('chart-policy-trend'), null, { renderer: 'svg' });
  chart1.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    legend: { data: ['国内政策', '国外政策'], bottom: 0, textStyle: { color: ink } },
    grid: { left: '8%', right: '5%', top: '10%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted }
    },
    yAxis: {
      type: 'value',
      name: '发布数量',
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    series: [
      {
        name: '国内政策',
        type: 'line',
        data: [2, 3, 4, 5, 6, 8, 12],
        smooth: true,
        itemStyle: { color: accent },
        areaStyle: { color: accent + '20' },
        lineStyle: { width: 3 }
      },
      {
        name: '国外政策',
        type: 'line',
        data: [1, 2, 2, 5, 7, 6, 8],
        smooth: true,
        itemStyle: { color: accent2 },
        areaStyle: { color: accent2 + '20' },
        lineStyle: { width: 3 }
      }
    ]
  });
  window.addEventListener('resize', function() { chart1.resize(); });

  // --- Chart 2: Domestic Policy Type ---
  var chart2 = echarts.init(document.getElementById('chart-domestic-type'), null, { renderer: 'svg' });
  chart2.setOption({
    animation: false,
    tooltip: { trigger: 'item', appendToBody: true },
    legend: { bottom: 0, textStyle: { color: ink } },
    series: [
      {
        name: '政策类型',
        type: 'pie',
        radius: ['40%', '65%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: true,
        itemStyle: { borderRadius: 6, borderColor: bg2, borderWidth: 2 },
        label: { show: true, color: ink, formatter: '{b}\n{c}项 ({d}%)' },
        data: [
          { value: 3, name: '国家级政策', itemStyle: { color: accent } },
          { value: 3, name: '地方政策', itemStyle: { color: accent2 } },
          { value: 5, name: '国家标准', itemStyle: { color: muted } },
          { value: 2, name: '团体标准', itemStyle: { color: '#d97706' } },
          { value: 2, name: '在研标准', itemStyle: { color: '#dc2626' } }
        ]
      }
    ]
  });
  window.addEventListener('resize', function() { chart2.resize(); });

  // --- Chart 3: Hot Words Frequency ---
  var chart3 = echarts.init(document.getElementById('chart-hotwords'), null, { renderer: 'svg' });
  chart3.setOption({
    animation: false,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, appendToBody: true },
    grid: { left: '15%', right: '8%', top: '5%', bottom: '5%' },
    xAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      data: ['跨境互联', 'GDPR合规', '风险评估', '零碳城市', '数据安全', '物联感知',
             '一网统管', '韧性城市', '智慧城管', '数据接入', '监测预警', 'AI优化',
             '城市生命线', '指标体系', 'CIM平台', '数字孪生', '城市体检', '数字化转型'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: ink, fontWeight: 500 }
    },
    series: [
      {
        name: '词频',
        type: 'bar',
        data: [
          { value: 3, itemStyle: { color: accent + '70' } },
          { value: 4, itemStyle: { color: accent + '75' } },
          { value: 5, itemStyle: { color: accent + '80' } },
          { value: 5, itemStyle: { color: accent + '80' } },
          { value: 6, itemStyle: { color: accent + '85' } },
          { value: 7, itemStyle: { color: accent + '85' } },
          { value: 7, itemStyle: { color: accent + '90' } },
          { value: 8, itemStyle: { color: accent + '90' } },
          { value: 8, itemStyle: { color: accent + '95' } },
          { value: 9, itemStyle: { color: accent } },
          { value: 10, itemStyle: { color: accent } },
          { value: 10, itemStyle: { color: accent } },
          { value: 11, itemStyle: { color: accent } },
          { value: 12, itemStyle: { color: accent } },
          { value: 13, itemStyle: { color: accent } },
          { value: 14, itemStyle: { color: accent } },
          { value: 16, itemStyle: { color: accent } },
          { value: 18, itemStyle: { color: accent } }
        ],
        barWidth: '60%',
        label: { show: true, position: 'right', color: muted, formatter: '{c}次' }
      }
    ]
  });
  window.addEventListener('resize', function() { chart3.resize(); });

  // --- Chart 4: Radar ---
  var chart4 = echarts.init(document.getElementById('chart-radar'), null, { renderer: 'svg' });
  chart4.setOption({
    animation: false,
    tooltip: { appendToBody: true },
    legend: { data: ['国内重点', '国外重点'], bottom: 0, textStyle: { color: ink } },
    radar: {
      indicator: [
        { name: '基础设施监测', max: 100 },
        { name: '数据标准化', max: 100 },
        { name: 'AI智能分析', max: 100 },
        { name: '数字孪生', max: 100 },
        { name: '碳排放监测', max: 100 },
        { name: '应急响应', max: 100 },
        { name: '数据主权', max: 100 },
        { name: '公众参与', max: 100 }
      ],
      axisName: { color: ink, fontWeight: 500 },
      splitArea: { areaStyle: { color: [bg2, '#f0f4f8'] } },
      axisLine: { lineStyle: { color: rule } },
      splitLine: { lineStyle: { color: rule } }
    },
    series: [
      {
        name: '领域覆盖',
        type: 'radar',
        data: [
          {
            value: [95, 90, 75, 80, 60, 85, 50, 70],
            name: '国内重点',
            itemStyle: { color: accent },
            areaStyle: { color: accent + '30' },
            lineStyle: { width: 2 }
          },
          {
            value: [70, 85, 90, 95, 85, 75, 95, 80],
            name: '国外重点',
            itemStyle: { color: accent2 },
            areaStyle: { color: accent2 + '30' },
            lineStyle: { width: 2 }
          }
        ]
      }
    ]
  });
  window.addEventListener('resize', function() { chart4.resize(); });

  // --- Chart 5: Trend Comparison ---
  var chart5 = echarts.init(document.getElementById('chart-trend'), null, { renderer: 'svg' });
  chart5.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    legend: { data: ['城市体检覆盖率', 'CIM平台覆盖率', '生命线监测覆盖率', '数字孪生应用率'], bottom: 0, textStyle: { color: ink } },
    grid: { left: '8%', right: '5%', top: '10%', bottom: '18%' },
    xAxis: {
      type: 'category',
      data: ['2023年', '2024年', '2025年', '2026年'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted }
    },
    yAxis: {
      type: 'value',
      name: '覆盖率/应用率 (%)',
      max: 100,
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted, formatter: '{value}%' },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    series: [
      {
        name: '城市体检覆盖率',
        type: 'line',
        data: [15, 35, 60, 95],
        itemStyle: { color: accent },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      },
      {
        name: 'CIM平台覆盖率',
        type: 'line',
        data: [10, 25, 45, 70],
        itemStyle: { color: accent2 },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      },
      {
        name: '生命线监测覆盖率',
        type: 'line',
        data: [5, 15, 30, 55],
        itemStyle: { color: '#d97706' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      },
      {
        name: '数字孪生应用率',
        type: 'line',
        data: [8, 18, 35, 58],
        itemStyle: { color: '#dc2626' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  });
  window.addEventListener('resize', function() { chart5.resize(); });
})();
