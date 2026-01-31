#!/usr/bin/env node

import { exec } from 'child_process'
import { promisify } from 'util'
import { readFile } from 'fs/promises'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const execAsync = promisify(exec)
const __dirname = dirname(fileURLToPath(import.meta.url))

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
}

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`)
}

async function loadConfig() {
  try {
    const config = await import('./deploy.config.js')
    return config.default
  } catch (error) {
    log.error('无法加载配置文件 deploy.config.js')
    process.exit(1)
  }
}

async function build() {
  log.info('开始构建项目...')
  try {
    await execAsync('npm run build')
    log.success('项目构建完成')
  } catch (error) {
    log.error('构建失败: ' + error.message)
    process.exit(1)
  }
}

async function deploy(env = 'production') {
  const config = await loadConfig()
  const envConfig = config[env]
  
  if (!envConfig) {
    log.error(`未找到环境配置: ${env}`)
    process.exit(1)
  }

  log.info(`开始部署到 ${env} 环境...`)
  log.info(`服务器: ${envConfig.host}`)
  log.info(`路径: ${envConfig.remotePath}`)

  // 构建 rsync 命令
  const sshOptions = [
    `-e "ssh -p ${envConfig.port}`,
    envConfig.privateKey ? `-i ${envConfig.privateKey}"` : '"'
  ].join(' ')

  const target = `${envConfig.username}@${envConfig.host}:${envConfig.remotePath}`

  try {
    // 备份旧版本
    if (envConfig.backup) {
      log.info('备份旧版本...')
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      const backupCmd = `ssh ${envConfig.privateKey ? `-i ${envConfig.privateKey}` : ''} -p ${envConfig.port} ${envConfig.username}@${envConfig.host} "mkdir -p ${envConfig.backupPath} && cp -r ${envConfig.remotePath} ${envConfig.backupPath}/backup-${timestamp}"`
      await execAsync(backupCmd)
      log.success('备份完成')
    }

    // 使用 rsync 同步文件
    log.info('上传文件到服务器...')
    const rsyncCmd = `rsync -avz --delete ${sshOptions} ${envConfig.localPath}/ ${target}/`
    await execAsync(rsyncCmd)
    log.success('文件上传完成')

    log.success(`🎉 部署成功！访问: http://${envConfig.host}`)
  } catch (error) {
    log.error('部署失败: ' + error.message)
    log.warn('请检查:')
    log.warn('1. SSH 连接配置是否正确')
    log.warn('2. 服务器路径是否存在且有写入权限')
    log.warn('3. 是否已安装 rsync')
    process.exit(1)
  }
}

// 主函数
async function main() {
  const args = process.argv.slice(2)
  const env = args[0] || 'production'

  console.log('\n🚀 开始部署流程\n')

  await build()
  await deploy(env)

  console.log('\n✨ 部署流程完成\n')
}

main().catch(error => {
  log.error('部署过程出错: ' + error.message)
  process.exit(1)
})
