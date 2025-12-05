const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 静态文件服务
app.use(express.static(path.join(__dirname, '.')));

// JSON解析中间件
app.use(express.json());

// 模拟投票数据存储（生产环境应使用数据库）
let votesData = {
    norris: 0,
    verstappen: 0,
    piastri: 0
};

// 获取当前投票数据
app.get('/api/votes', (req, res) => {
    res.json(votesData);
});

// 提交投票
app.post('/api/votes', (req, res) => {
    const { driver } = req.body;
    
    if (!driver || !votesData.hasOwnProperty(driver)) {
        return res.status(400).json({ error: '无效的驾驶员选择' });
    }
    
    votesData[driver]++;
    res.json({ success: true, votes: votesData });
});

// 重置投票数据
app.post('/api/votes/reset', (req, res) => {
    votesData = {
        norris: 0,
        verstappen: 0,
        piastri: 0
    };
    res.json({ success: true, votes: votesData });
});

// 主页路由
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 错误处理
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: '服务器错误' });
});

app.listen(PORT, () => {
    console.log(`F1投票系统运行在 http://localhost:${PORT}`);
});
