#!/usr/bin/env node

import { exec } from 'child_process'
import { promisify } from 'util'
import { readFile, access } from 'fs/promises'

const execAsync = promisify(exec)

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
}

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  step: (msg) => console.log(`${colors.cyan}▸${colors.reset} ${msg}`)
}

async function checkVercelCLI() {
  try {
    await execAsync('vercel --version')
    return true
  } catch (error) {
    return false
  }
}

async function installVercelCLI() {
  log.info('检测到未安装 Vercel CLI，正在安装...')
  try {
    await execAsync('npm install -g vercel')
    log.success('Vercel CLI 安装成功')
    return true
  } catch (error) {
    log.error('Vercel CLI 安装失败')
    log.warn('请手动安装: npm install -g vercel')
    return false
  }
}

async function checkVercelConfig() {
  try {
    await access('vercel.json')
    return true
  } catch {
    return false
  }
}

async function deploy(isProduction = false) {
  const args = process.argv.slice(2)
  const prod = args.includes('--prod') || args.includes('-p') || isProduction
  
  console.log('\n🚀 Vercel 部署流程\n')

  // 检查 Vercel CLI
  log.step('检查 Vercel CLI...')
  const hasVercelCLI = await checkVercelCLI()
  
  if (!hasVercelCLI) {
    const installed = await installVercelCLI()
    if (!installed) {
      process.exit(1)
    }
  } else {
    log.success('Vercel CLI 已安装')
  }

  // 检查配置文件
  const hasConfig = await checkVercelConfig()
  if (!hasConfig) {
    log.warn('未找到 vercel.json 配置文件，将使用默认配置')
  }

  // 构建项目
  log.step('构建项目...')
  try {
    await execAsync('npm run build')
    log.success('项目构建完成')
  } catch (error) {
    log.error('构建失败: ' + error.message)
    process.exit(1)
  }

  // 部署到 Vercel
  log.step(prod ? '部署到生产环境...' : '部署到预览环境...')
  try {
    const deployCmd = prod ? 'vercel --prod' : 'vercel'
    const { stdout } = await execAsync(deployCmd)
    
    console.log('\n' + stdout)
    log.success('🎉 部署成功！')
    
    // 提取部署 URL
    const urlMatch = stdout.match(/https:\/\/[^\s]+/)
    if (urlMatch) {
      console.log(`\n🌐 访问地址: ${colors.cyan}${urlMatch[0]}${colors.reset}\n`)
    }
  } catch (error) {
    log.error('部署失败: ' + error.message)
    
    if (error.message.includes('not authorized')) {
      log.warn('\n请先登录 Vercel:')
      log.warn('运行命令: vercel login')
    }
    
    process.exit(1)
  }
}

// 主函数
async function main() {
  const args = process.argv.slice(2)
  
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
Vercel 部署脚本

用法:
  node deploy-vercel.js [选项]

选项:
  --prod, -p    部署到生产环境
  --help, -h    显示帮助信息

示例:
  node deploy-vercel.js           # 部署到预览环境
  node deploy-vercel.js --prod    # 部署到生产环境
  npm run deploy:vercel           # 部署到预览环境
  npm run deploy:vercel:prod      # 部署到生产环境
    `)
    process.exit(0)
  }

  const isProduction = args.includes('--prod') || args.includes('-p')
  await deploy(isProduction)
}

main().catch(error => {
  log.error('部署过程出错: ' + error.message)
  process.exit(1)
})
