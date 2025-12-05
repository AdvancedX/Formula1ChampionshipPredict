# F1 世界冠军投票系统

一个简洁现代的F1世界冠军投票应用，支持实时投票统计和数据持久化。

## 功能特性

- 📊 实时投票统计
- 🎨 现代化UI设计
- 💾 数据持久化存储
- 📱 响应式设计
- 🚀 易于部署

## 部署指南

### 本地开发

```bash
# 安装依赖
npm install

# 启动服务器
npm start

# 访问 http://localhost:3000
```

### 云端部署

#### Heroku 部署
```bash
# 1. 安装 Heroku CLI
# 访问 https://devcenter.heroku.com/articles/heroku-cli

# 2. 登录 Heroku
heroku login

# 3. 创建应用
heroku create your-app-name

# 4. 部署
git push heroku main

# 5. 查看日志
heroku logs --tail
```

#### Railway 部署
1. 访问 https://railway.app
2. 连接你的 GitHub 仓库
3. 选择这个项目
4. 自动部署完成

#### Render 部署
1. 访问 https://render.com
2. 创建新的 Web Service
3. 连接 GitHub 仓库
4. 设置：
   - Build Command: `npm install`
   - Start Command: `npm start`
5. 部署

#### Vercel 部署
1. 访问 https://vercel.com
2. 导入项目
3. Vercel 会自动检测设置
4. 点击部署

#### 使用 Docker

创建 `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

构建和运行：
```bash
docker build -t f1-voting .
docker run -p 3000:3000 f1-voting
```

#### VPS 部署 (Ubuntu/CentOS)

```bash
# 1. SSH 连接到服务器
ssh root@your-server-ip

# 2. 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. 克隆项目
git clone https://github.com/your-username/f1-voting.git
cd f1-voting

# 4. 安装依赖
npm install

# 5. 使用 PM2 管理进程
npm install -g pm2
pm2 start server.js --name "f1-voting"
pm2 startup
pm2 save

# 6. 配置 Nginx 反向代理
sudo apt-get install nginx
```

Nginx 配置 (`/etc/nginx/sites-available/default`):
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用 SSL:
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## API 文档

### 获取投票数据
```
GET /api/votes
```

响应:
```json
{
  "norris": 10,
  "verstappen": 15,
  "piastri": 8
}
```

### 提交投票
```
POST /api/votes
Content-Type: application/json

{
  "driver": "norris"
}
```

### 重置投票
```
POST /api/votes/reset
```

## 环境变量

创建 `.env` 文件:
```
PORT=3000
NODE_ENV=production
```

## 目录结构

```
.
├── index.html          # 前端界面
├── server.js           # Node.js 服务器
├── package.json        # 项目配置
├── Dockerfile          # Docker 配置
├── .gitignore          # Git 忽略文件
└── README.md           # 文档
```

## 常见问题

**Q: 如何更改端口？**
A: 在环境变量中设置 `PORT=8080`

**Q: 投票数据会持久化吗？**
A: 目前数据存储在内存中。如需持久化，建议连接数据库如 MongoDB 或 PostgreSQL。

**Q: 如何添加更多功能？**
A: 修改 `index.html` 前端和 `server.js` 后端即可。

## 许可证

MIT
