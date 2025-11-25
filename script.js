// 模擬智慧家庭電器資料
const devices = [
    { name: '冷氣', status: '開啟', power: 1200 },
    { name: '燈', status: '關閉', power: 0 },
    { name: '電視', status: '開啟', power: 300 },
    { name: '冰箱', status: '正常運作', power: 150 },
];

const weeklyUsage = [50, 60, 70, 80, 90, 100, 110];
const monthlyUsage = [500, 600, 700, 800, 900, 1000, 1100];
let isWeekly = true;

window.onload = function() {
    const dashboard = document.getElementById('dashboard');
    const devicesContainer = document.getElementById('devices');
    const usageChartContainer = document.getElementById('usageChart');
    const peakTimeElement = document.getElementById('peakTime');
    const highestDeviceElement = document.getElementById('highestDeviceName');

    // 生成家電狀態
    devices.forEach(device => {
        const deviceElement = document.createElement('div');
        deviceElement.className = 'device';
        deviceElement.innerHTML = `
            <h2>${device.name}</h2>
            <p>狀態: ${device.status}</p>
            <p>耗電量: ${device.power}W</p>
        `;
        devicesContainer.appendChild(deviceElement);
    });

    // 用電量圖表
    const renderChart = () => {
        Highcharts.chart(usageChartContainer, {
            chart: {
                type: 'line',
                backgroundColor: '#1f1f1f',
            },
            title: {
                text: isWeekly ? '本週用電量' : '本月用電量',
                style: { color: '#ffffff' },
            },
            xAxis: {
                categories: ['日', '一', '二', '三', '四', '五', '六'],
                labels: { style: { color: '#ffffff' } },
            },
            yAxis: {
                title: {
                    text: '用電量 (kWh)',
                    style: { color: '#ffffff' },
                },
                labels: { style: { color: '#ffffff' } },
            },
            series: [{
                name: '用電量',
                data: isWeekly ? weeklyUsage : monthlyUsage,
                color: '#0078d7',
            }],
        });
    };

    renderChart();

    document.getElementById('toggleUsage').onclick = () => {
        isWeekly = !isWeekly;
        renderChart();
    };

    // 一天中最高用電時段
    peakTimeElement.textContent = '18:00';

    // 目前耗電量最高的家電
    const highestDevice = devices.reduce((max, device) => device.power > max.power ? device : max, devices[0]);
    highestDeviceElement.textContent = highestDevice.name;
};