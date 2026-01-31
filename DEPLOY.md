# 部署指南

本项目支持两种部署方式：
- **SSH 部署** - 部署到自己的服务器
- **Vercel 部署** - 一键部署到 Vercel 平台（推荐新手）

---

## 方式一：Vercel 部署（推荐）

### 优势
- ✓ 零配置，开箱即用
- ✓ 全球 CDN 加速
- ✓ 自动 HTTPS
- ✓ 免费额度充足
- ✓ 支持预览环境

### 快速开始

#### 1. 首次使用需要登录

```bash
# 安装 Vercel CLI（如果未安装）
npm install -g vercel

# 登录 Vercel
vercel login
```

#### 2. 一键部署

```bash
# 部署到预览环境（用于测试）
npm run deploy:vercel

# 部署到生产环境
npm run deploy:vercel:prod
```

就这么简单！脚本会自动：
1. 构建项目
2. 上传到 Vercel
3. 返回访问地址

### Vercel 配置说明

`vercel.json` 文件已配置好：
- 自动处理 Vue Router 路由
- 静态资源缓存优化
- SPA 单页应用支持

### 环境变量（可选）

如果需要环境变量，在 Vercel 项目设置中添加，或创建 `.env` 文件：

```bash
VITE_API_URL=https://api.example.com
VITE_APP_TITLE=My Website
```

---

## 方式二：SSH 部署到自己的服务器

### 快速开始

### 1. 配置部署信息

编辑 `deploy.config.js` 文件，填入你的服务器信息：

```javascript
production: {
  host: 'your-server.com',           // 你的服务器地址
  port: 22,                           // SSH 端口
  username: 'root',                   // SSH 用户名
  privateKey: '~/.ssh/id_rsa',       // SSH 私钥路径
  remotePath: '/var/www/html',       // 服务器部署路径
  localPath: 'dist',                 // 本地构建目录
  backup: true,                       // 是否备份旧版本
  backupPath: '/var/www/backups'     // 备份目录
}
```

### 2. 一行命令部署

```bash
# 部署到生产环境
npm run deploy

# 部署到测试环境
npm run deploy:staging
```

## 部署前准备

### 1. 确保服务器已安装 rsync

```bash
# CentOS/RHEL
sudo yum install rsync

# Ubuntu/Debian
sudo apt-get install rsync
```

### 2. 配置 SSH 免密登录（推荐）

```bash
# 生成 SSH 密钥（如果还没有）
ssh-keygen -t rsa -b 4096

# 复制公钥到服务器
ssh-copy-id -p 22 username@your-server.com

# 测试连接
ssh username@your-server.com
```

### 3. 确保服务器目录存在且有权限

```bash
# 登录服务器创建目录
ssh username@your-server.com
mkdir -p /var/www/html
mkdir -p /var/www/backups
chmod 755 /var/www/html
```

## 部署流程

脚本会自动执行以下步骤：

1. ✓ 构建项目 (`npm run build`)
2. ✓ 备份服务器上的旧版本（如果启用）
3. ✓ 使用 rsync 同步文件到服务器
4. ✓ 显示部署结果

## 多环境部署

你可以在 `deploy.config.js` 中配置多个环境：

```javascript
export default {
  production: { /* 生产环境配置 */ },
  staging: { /* 测试环境配置 */ },
  development: { /* 开发环境配置 */ }
}
```

然后使用：

```bash
npm run deploy              # 生产环境
npm run deploy:staging      # 测试环境
node deploy.js development  # 开发环境
```

## 故障排查

### 连接失败

- 检查服务器地址和端口是否正确
- 确认 SSH 密钥路径是否正确
- 测试 SSH 连接：`ssh -p 22 username@your-server.com`

### 权限错误

- 确保服务器目录有写入权限
- 检查 SSH 用户是否有足够权限

### rsync 未找到

- 在服务器上安装 rsync
- 在本地安装 rsync（macOS 通常已预装）

## 安全建议

1. ✓ 使用 SSH 密钥而非密码
2. ✓ 不要将 `deploy.config.js` 提交到公共仓库（已添加到 .gitignore）
3. ✓ 使用非 root 用户部署
4. ✓ 定期更新服务器和依赖包

## Nginx 配置示例

如果使用 Nginx 作为 Web 服务器：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 启用 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

## 高级功能

### 自定义部署脚本

你可以修改 `deploy.js` 添加更多功能：

- 部署前运行测试
- 部署后清理缓存
- 发送部署通知
- 回滚到上一个版本

### 示例：添加部署通知

```javascript
// 在 deploy.js 的 deploy 函数末尾添加
async function sendNotification(env) {
  // 发送钉钉/企业微信/邮件通知
  console.log(`✉️  已发送部署通知: ${env} 环境部署成功`)
}
```


---

## 部署方式对比

| 特性 | Vercel 部署 | SSH 部署 |
|------|------------|----------|
| 难度 | ⭐ 简单 | ⭐⭐⭐ 需要服务器知识 |
| 速度 | 🚀 全球 CDN | 取决于服务器 |
| 成本 | 免费（有限额） | 需要购买服务器 |
| HTTPS | 自动配置 | 需要手动配置 |
| 适合场景 | 个人项目、快速上线 | 企业项目、完全控制 |

## 推荐工作流

### 开发流程
```bash
# 1. 本地开发
npm run dev

# 2. 部署到 Vercel 预览环境测试
npm run deploy:vercel

# 3. 测试通过后部署到生产环境
npm run deploy:vercel:prod
```

### 团队协作
```bash
# 开发分支 -> Vercel 预览环境
git checkout develop
npm run deploy:vercel

# 主分支 -> Vercel 生产环境
git checkout main
npm run deploy:vercel:prod
```

## CI/CD 自动部署

### GitHub Actions + Vercel

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

### Vercel Git 集成（最简单）

1. 访问 [vercel.com](https://vercel.com)
2. 导入你的 Git 仓库
3. 每次 push 代码自动部署

## 常见问题

### Vercel 部署

**Q: 如何回滚到上一个版本？**
```bash
vercel rollback
```

**Q: 如何查看部署历史？**
```bash
vercel ls
```

**Q: 如何删除部署？**
```bash
vercel rm [deployment-url]
```

**Q: 部署失败怎么办？**
- 检查构建日志：`vercel logs [deployment-url]`
- 确认 `vercel.json` 配置正确
- 确认已登录：`vercel whoami`

### SSH 部署

参考上面的故障排查部分。

## 更多资源

- [Vercel 官方文档](https://vercel.com/docs)
- [Vite 部署指南](https://vitejs.dev/guide/static-deploy.html)
- [Vue Router 部署配置](https://router.vuejs.org/guide/essentials/history-mode.html)
