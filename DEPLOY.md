# 部署指南

## 快速开始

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
