import React, { useState, useEffect } from 'react';
import { Layout, Menu } from 'antd';
import ReactEcharts from 'echarts-for-react';

const { Header, Content, Sider } = Layout;

function App() {
  const [selectedMenu, setSelectedMenu] = useState('1');
  
  const [chartData, setChartData] = useState({ names: [], counts: [] });

  useEffect(() => {
    if (selectedMenu === '1') {
      // 去访问后端地址
      fetch('http://127.0.0.1:8080/api/movie-stats')
        .then(response => response.json())
        .then(data => {
          setChartData({
            names: data.xAxisData,
            counts: data.seriesData
          });
        });
    }
  }, [selectedMenu]);

  // 配置 ECharts 图表长什么样
  const getOption = () => {
    return {
      title: { text: '豆瓣电影评价人数 TOP 7', left: 'center' },
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: chartData.names,
        axisLabel: { interval: 0, rotate: 30 }
      },
      yAxis: { type: 'value' },
      series: [{
        name: '评价人数',
        type: 'bar', 
        data: chartData.counts,
        itemStyle: { color: '#5470C6' }
      }]
    };
  };

  const menuItems = [
    { key: '1', label: '展示图表 A (豆瓣数据)' },
    { key: '2', label: '展示图表 B (敬请期待)' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} theme="dark">
        <div style={{ height: '60px', color: 'white', textAlign: 'center', lineHeight: '60px', fontSize: '18px', fontWeight: 'bold' }}>
          我的数据控制台
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={menuItems}
          onClick={(e) => setSelectedMenu(e.key)}
        />
      </Sider>

      <Layout>
        <Header style={{ background: '#fff', padding: 0, textAlign: 'center', fontSize: '20px', fontWeight: 'bold' }}>
          全栈数据可视化展示
        </Header>
        
        <Content style={{ margin: '16px', padding: 24, background: '#fff', minHeight: 280 }}>
          <h3 style={{ marginBottom: '30px' }}>当前视图: 菜单 {selectedMenu}</h3>
          
          {/* 判断逻辑：如果选了菜单 1，就显示 ECharts，否则显示敬请期待 */}
          {selectedMenu === '1' ? (
            <ReactEcharts option={getOption()} style={{ height: '400px', width: '100%' }} />
          ) : (
            <div style={{ border: '2px dashed #ccc', height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#999' }}>
              这里即将展示图表 B...
            </div>
          )}

        </Content>
      </Layout>
    </Layout>
  );
}

export default App;