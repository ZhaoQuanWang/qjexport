# 网站上线指南：qjexport.com + GitHub Pages（纯静态，零服务器）

你的站点是 Vite 构建的纯静态网站，二维码弹窗、9 种语言、联系方式全部是前端内容，**不需要任何后端或服务器**。GitHub Pages 免费托管 + 免费 HTTPS 正好合适，且天然面向海外客户，无需国内 ICP 备案。

## 你的现成信息

| 项目 | 值 |
|---|---|
| 域名 | `qjexport.com`（已在 Cloudflare 托管 DNS） |
| 对外访问地址 | `www.qjexport.com`（根域名 `qjexport.com` 也会跳转过来） |
| GitHub 仓库 | `https://github.com/ZhaoQuanWang/qjexport`（公开，默认分支 `main`） |
| 构建命令 | `npm run build`，输出目录 `dist` |
| 项目本地路径 | `C:/Users/Administrator/WorkBuddy/spaces/2026_11_26_15-26-58/car-export-site` |

项目里已备好：`.github/workflows/deploy.yml`（push 后自动构建部署）、`.gitignore`、`public/CNAME`（内容为 `www.qjexport.com`）、`public/images/qr/` 5 张二维码。

---

## 第 1 步：确认 Git 可用（本机已修好）

之前在 PowerShell 里报「无法将 git 识别为 cmdlet」，是因为 Git 没在 PATH 里。已把 WorkBuddy 自带的 PortableGit 加入用户 PATH。**重新打开一个 PowerShell 窗口**再执行：

```powershell
git --version
```

能输出 `git version 2.55.0.windows.3` 就正常了。若当前窗口仍不识别，可先执行一次：

```powershell
$env:Path += ';C:\Program Files\WorkBuddy\resources\vendor\PortableGit\cmd'
```

---

## 第 2 步：push 代码到 GitHub

仓库已建好且为空。在项目目录执行：

```powershell
cd "C:/Users/Administrator/WorkBuddy/spaces/2026_11_26_15-26-58/car-export-site"
git init
git config user.name "ZhaoQuanWang"
git config user.email "你的GitHub账号邮箱"
git add .
git commit -m "汽车出口展示站：社媒二维码、报价弹窗、真实联系方式"
git branch -M main
git remote add origin https://github.com/ZhaoQuanWang/qjexport.git
git push -u origin main
```

认证说明：HTTPS push 需要 GitHub 凭据。推荐安装 GitHub 连接插件后在对话里授权，或在本机安装 GitHub Desktop 登录后用图形界面 push。若用命令行，可在 GitHub → Settings → Developer settings → Personal access tokens 生成带 `repo` 权限的 token，在提示输入密码时粘贴 token（不是账号密码）。

push 成功后，**必须先启用 Pages 站点**：进入仓库 → **Settings** → **Pages** → Build and deployment，把 **Source** 选成 **GitHub Actions**。这一步是所有后续操作的前提——不启用站点，工作流会在 `Setup Pages` 步骤失败（构建本身是成功的）。

启用后触发一次新部署，用下面任一方式：

1. **推荐**：进入 **Actions** 标签，左侧列表点 **Deploy to GitHub Pages**，在右侧点 **Run workflow**（中文界面为「运行工作流」）→ 选 `main` → 点绿色按钮。这个按钮在列表页就能看到，比 Re-run 好找。
2. 进入某一次运行详情页，右上角点 **Re-run jobs**（中文为「重新运行作业」）→ **Re-run all jobs**（中文为「重新运行所有作业」）。注意：这个按钮只在运行结束后才出现，且在运行详情页右上角，不在列表页。

约 1–2 分钟后绿色对勾表示成功，先用 `https://zhaoquanwang.github.io/qjexport/` 确认页面正常。

> 当前状态：两次 push 各触发一次运行，均在 `Setup Pages` 失败（Build 已成功）。原因是 Pages 站点尚未启用（Pages API 返回 404）。按顺序先启用 Pages，再用上面的「运行工作流」按钮触发即可。

---

## 第 3 步：把 qjexport.com 绑定到 GitHub Pages

### 3.1 仓库里的 CNAME 文件

`public/CNAME` 已写好，内容只有一行：

```
www.qjexport.com
```

> 你用的是自定义 Actions 工作流，GitHub 文档说明这种方式下 CNAME 文件会被忽略、不是必需；但保留它无害，且将来若改回分支发布也能直接用。真正生效的是第 3.3 步在 Pages 设置里填的域名。

### 3.2 Cloudflare DNS 解析记录

登录 Cloudflare → 选中 `qjexport.com` → DNS → Records，添加：

**www 子域名（主访问地址）：**

| 类型 | 名称 | 目标 | 代理状态 |
|---|---|---|---|
| CNAME | `www` | `zhaoquanwang.github.io` | **仅 DNS（灰云）** |

**根域名（让 `qjexport.com` 也能打开并跳转到 www）：**

| 类型 | 名称 | 值 |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

建议同时加 IPv6（可选但推荐）：

| 类型 | 名称 | 值 |
|---|---|---|
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

注意：
- **不要**开启 Cloudflare 的橙色云代理（Proxied），否则 GitHub Pages 的证书签发会被拦截。保持灰云（DNS only）。
- 如果列表里已有默认解析记录（如 `qjexport.com` 指向某个占位 IP），先删掉再加上面的记录。
- 不建议使用通配符记录 `*.qjexport.com`，会有域名接管风险。

### 3.3 GitHub 里启用自定义域名 + HTTPS

仓库 → **Settings** → **Pages** → Custom domain 填入：

```
www.qjexport.com
```

点 Save，等 DNS 生效（几分钟到几小时）。DNS 检查通过后勾选 **Enforce HTTPS**，GitHub 自动签发免费证书。浏览器打开 `https://www.qjexport.com`，地址栏出现小锁即完成。

### 3.4 DNSSEC

你的域名 DNS 在 Cloudflare，**网站稳定后**可在 Cloudflare 面板一键开启 DNSSEC（免费，DS 记录自动提交到注册局，约 1–2 天生效）。注意：将来如果要更换 DNS 托管服务商，必须先关闭 DNSSEC 再切换，否则会出现解析失败。当前阶段可先不开，不影响 HTTPS。

---

## 第 4 步：以后改内容怎么更新

```bash
git add .
git commit -m "更新说明"
git push
```

GitHub Actions 自动重新构建部署，1–2 分钟后线上就是新版本。**不用手动上传，不用碰服务器。**

---

## 常见问题

- **打开显示 404**：确认 Settings → Pages 的 Source 是 GitHub Actions，且 Actions 最近一次运行是绿色；自定义域名要等 DNS 完全生效。
- **HTTPS 勾不上**：确认 CNAME 记录值是 `zhaoquanwang.github.io`、Cloudflare 代理状态为灰云、没有残留 AAAA/IPv4 指向别处；DNSSEC 若只在一侧开启也会导致证书签发失败。
- **git 不识别**：新开 PowerShell 窗口，或执行 `$env:Path += ';C:\Program Files\WorkBuddy\resources\vendor\PortableGit\cmd'`。
- **二维码扫不出来**：确认 `public/images/qr/` 下 5 张图片都在，且 push 时一并上传。
- **联系方式要改**：编辑 `src/data/site.ts` 的 `contact` 对象，push 后自动生效，全站 9 种语言同步。
- **国内访问慢**：GitHub Pages 在国内速度不稳定，但你只面向海外客户，无需担心。

---

## 过渡期

WorkBuddy 分享链接目前仍可用：`https://huamao-auto-export-47583.app.workbuddy.host/?sharecode=VWEAERMMDT`。等 `www.qjexport.com` 的 HTTPS 验证通过后，再把新域名发给客户，逐步弃用旧链接。
