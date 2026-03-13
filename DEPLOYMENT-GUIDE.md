# Noxar Vision 网站部署指南

## 域名信息
- **已注册域名**: noxarvision.com
- **网站类型**: 静态网站（HTML + CSS + JavaScript）
- **目标**: 将网站部署到服务器并绑定域名

---

## 方案一：Vercel 部署（推荐 - 最简单）

### 为什么选择 Vercel？
- ✅ 完全免费（个人项目）
- ✅ 自动 HTTPS/SSL 证书
- ✅ 全球 CDN 加速
- ✅ 自动构建和部署
- ✅ 支持 GitHub/GitLab/Bitbucket

### 步骤 1：准备 GitHub 账号

1. 如果没有 GitHub 账号，访问 [github.com](https://github.com) 注册
2. 登录 GitHub

### 步骤 2：创建代码仓库

1. 点击右上角 "+" → "New repository"
2. 填写信息：
   - Repository name: `noxar-vision`
   - Description: `Noxar Vision hunting night vision products website`
   - 选择 **Public**（公开）
   - **不要勾选** "Add a README file"
   - 点击 "Create repository"

### 步骤 3：上传代码到 GitHub

**方法 A：使用 Git 命令行**

```bash
# 进入项目目录
cd c:\Users\Administrator\WorkBuddy\20260312144240

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit: Noxar Vision website"

# 添加远程仓库（替换 YOUR_USERNAME 为您的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/noxar-vision.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

**方法 B：使用 GitHub Desktop（图形界面工具）**

1. 下载安装 [GitHub Desktop](https://desktop.github.com/)
2. 打开 GitHub Desktop，登录 GitHub 账号
3. File → Add Local Repository
4. 选择项目文件夹：`c:\Users\Administrator\WorkBuddy\20260312144240`
5. 点击 "Create a repository for this project"
6. 填写仓库名称：`noxar-vision`
7. 点击 "Create repository"
8. 点击 "Publish repository" 上传到 GitHub

### 步骤 4：连接 Vercel

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Sign Up" → 选择 "Continue with GitHub"
3. 授权 Vercel 访问您的 GitHub
4. 登录后，点击 "Add New..." → "Project"
5. 选择您刚创建的仓库 `noxar-vision`
6. 配置项目：
   - Framework Preset: **Other**
   - Root Directory: `./` （默认）
   - Build Command: 留空
   - Output Directory: `./` 或留空
7. 点击 "Deploy"

### 步骤 5：等待部署完成

- Vercel 会自动构建和部署
- 通常 1-2 分钟完成
- 完成后会显示庆祝动画和预览链接

### 步骤 6：绑定自定义域名

1. 在 Vercel 项目页面，点击 "Settings"
2. 左侧菜单选择 "Domains"
3. 输入域名：`noxarvision.com`
4. 点击 "Add"
5. 同时添加：`www.noxarvision.com`（可选）

### 步骤 7：配置 DNS 记录

**在您的域名注册商处配置 DNS：**

#### 方式 A：使用 A 记录（推荐）

| 类型 | 名称 | 值 | TTL |
|------|------|-----|-----|
| A | @ | 76.76.21.21 | 3600 |
| CNAME | www | cname.vercel-dns.com | 3600 |

#### 方式 B：使用 CNAME（如果不支持 A 记录）

| 类型 | 名称 | 值 | TTL |
|------|------|-----|-----|
| CNAME | @ | cname.vercel-dns.com | 3600 |
| CNAME | www | cname.vercel-dns.com | 3600 |

**DNS 配置位置**：
- 如果在国内注册商（如阿里云、腾讯云、Namecheap等）
- 登录域名管理控制台
- 找到 DNS 解析设置
- 添加上述记录

### 步骤 8：等待 DNS 生效

- DNS 生效时间：10分钟 - 48小时
- 通常 30 分钟内即可生效
- 在 Vercel 的 Domains 页面可以看到验证状态

### 步骤 9：验证部署

- 访问 `https://noxarvision.com`
- 检查网站是否正常显示
- 检查 HTTPS 证书是否有效（浏览器地址栏显示锁图标）

---

## 方案二：Netlify 部署（同样简单）

### 步骤 1：上传代码到 GitHub
（同 Vercel 方案的步骤 1-3）

### 步骤 2：连接 Netlify

1. 访问 [netlify.com](https://www.netlify.com)
2. 点击 "Sign up" → 选择 "GitHub"
3. 授权 Netlify 访问 GitHub
4. 登录后，点击 "Add new site" → "Import an existing project"
5. 选择 GitHub，找到 `noxar-vision` 仓库
6. 配置构建设置：
   - Build command: 留空
   - Publish directory: `.` 或 `/`
7. 点击 "Deploy site"

### 步骤 3：绑定域名

1. 在 Site settings → Domain management
2. 点击 "Add custom domain"
3. 输入：`noxarvision.com`
4. 按提示添加 DNS 记录：

| 类型 | 名称 | 值 |
|------|------|-----|
| A | @ | 75.2.60.5 |
| CNAME | www | [您的站点名称].netlify.app |

### 步骤 4：启用 HTTPS

- Netlify 会自动配置免费 SSL 证书
- 在 Domain settings 中确认 HTTPS 已启用

---

## 方案三：使用腾讯云/阿里云（国内服务器）

### 优势
- 国内访问速度快
- 中文客服支持
- 备案后可使用国内服务器

### 步骤

#### 1. 购买服务器

**腾讯云推荐配置**：
- 产品：轻量应用服务器
- 配置：1核2G 足够
- 地域：选择离客户最近的区域
- 系统：Ubuntu 20.04 或 CentOS 7.9
- 价格：约 60-100元/年

#### 2. 网站备案（必需）

**如果服务器在中国大陆，必须先备案**：
1. 登录腾讯云控制台
2. 进入"网站备案"服务
3. 提交备案申请
4. 准备材料：营业执照、法人身份证、域名证书
5. 等待审核：通常 7-20 天

#### 3. 上传网站文件

**使用 FTP 工具上传**：
1. 下载 FileZilla 或 WinSCP
2. 连接服务器（使用服务器IP、用户名、密码）
3. 上传所有网站文件到 `/var/www/html/` 目录

**或使用 SSH 命令上传**：
```bash
# 使用 SCP 上传
scp -r c:\Users\Administrator\WorkBuddy\20260312144240\* root@服务器IP:/var/www/html/
```

#### 4. 安装 Web 服务器

**安装 Nginx**：
```bash
# 更新系统
sudo apt update

# 安装 Nginx
sudo apt install nginx -y

# 启动 Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

#### 5. 配置域名解析

在腾讯云 DNS 解析中添加：

| 类型 | 名称 | 值 |
|------|------|-----|
| A | @ | 服务器公网IP |
| A | www | 服务器公网IP |

#### 6. 配置 SSL 证书

**使用 Let's Encrypt 免费证书**：
```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx -y

# 申请证书
sudo certbot --nginx -d noxarvision.com -d www.noxarvision.com

# 自动续期
sudo certbot renew --dry-run
```

---

## 方案四：使用腾讯云静态网站托管

### 优势
- 无需服务器
- 自动 CDN 加速
- 配置简单
- 成本低

### 步骤

1. 登录腾讯云控制台
2. 进入"静态网站托管"服务
3. 创建新站点
4. 上传网站文件
5. 配置自定义域名 `noxarvision.com`
6. 配置 DNS 解析（按控制台提示）

---

## 推荐方案对比

| 方案 | 难度 | 成本 | 速度 | 推荐指数 |
|------|------|------|------|----------|
| Vercel | ⭐ | 免费 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Netlify | ⭐ | 免费 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 腾讯云/阿里云 | ⭐⭐⭐ | 60-100元/年 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| 腾讯云静态托管 | ⭐⭐ | 按量付费 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 我的推荐

### 如果客户主要在国外：**选择 Vercel 或 Netlify**
- 免费
- 快速
- 无需备案
- 自动 HTTPS

### 如果客户主要在国内：
- **方案 A**：使用腾讯云静态托管（无需服务器，简单）
- **方案 B**：使用腾讯云服务器 + 备案（速度最快）

---

## 部署后需要做的事

1. **更新联系信息**
   - 替换电话号码、邮箱为真实信息
   - 更新公司地址

2. **添加真实产品图片**
   - 将产品图片放入 `images/products/` 文件夹
   - 更新 HTML 中的图片路径

3. **配置表单提交**
   - 设置表单后端服务（推荐 Formspree、Netlify Forms）
   - 或配置邮件发送服务

4. **SEO 优化**
   - 更新每个页面的 meta 标签
   - 添加 sitemap.xml
   - 提交到 Google Search Console

5. **测试功能**
   - 测试多语言切换
   - 测试响应式设计
   - 测试所有链接

---

## 需要帮助？

如果您在部署过程中遇到任何问题，请告诉我：
1. 您选择的是哪个方案？
2. 遇到了什么错误或问题？
3. 我可以提供更详细的指导

祝部署顺利！🚀
