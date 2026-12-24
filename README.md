# CF VPS Monitor

基于 Cloudflare Workers 的 VPS 探针面板。前端、API 和定时任务运行在 Worker 上，数据存放在 Cloudflare D1，实时状态由 Durable Objects 维护。

当前仓库已经按自用生产环境整理：仓库与 Agent 下载源指向 `haotiandao/cf-vps-monitor`，默认面板域名为 `https://example.com`，通知配置使用通用示例或由后台自行填写。


更新详情：[CHANGELOG.md](./CHANGELOG.md)

## 功能概览

- 服务器在线状态、系统信息和资源占用监控
- 网站可用性检测
- 后台管理、登录保护和 MFA
- Telegram、SMTP 邮件、Webhook、QQ 多通道通知
- Cloudflare D1 数据存储
- Linux、Windows、OpenWrt/iStoreOS Agent 安装脚本

## 当前架构

- 前端、API、定时任务：Cloudflare Workers
- 实时状态：Cloudflare Durable Objects
- 数据库：Cloudflare D1
- 服务器探针：Go Agent
- 默认面板域名：`https://example.com`

## Cloudflare 绑定

Worker 需要这些绑定：

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `DB` | D1 Database | 面板数据库，当前数据库名 `cf-vps-monitor` |
| `LIVE_DATA` | Durable Object | 实时数据 |
| `RATE_LIMIT` | Durable Object | 限流 |
| `JWT_SECRET` | Worker Secret | 后台登录签名密钥，至少 32 字节 |

不需要 Supabase，不需要 `SUPABASE_URL`，也不需要 `SUPABASE_SECRET_KEY`。

## 部署

部署前确认 Cloudflare 已绑定 D1、Durable Objects，并设置好 `JWT_SECRET`（例如：`npx wrangler secret put JWT_SECRET`，至少 32 字节随机字符串）。

```bash
npm install
npm run build
npm run verify:cloudflare
npm run deploy
```

部署配置在 `wrangler.toml`：

- `workers_dev = false`
- `preview_urls = false`
- D1 绑定名必须是 `DB`

## 后台入口

后台路径默认为 `/htd`，例如：

```text
https://example.com/htd/login
```

## 初始化数据库

首次部署后访问：

```text
https://example.com/db-init
```

创建管理员后，初始化接口会自动锁定。

## 安装 Agent

后台创建服务器后，点“生成安装命令”，复制命令到 VPS 运行。

安装脚本默认从当前面板域名加载：

```text
https://example.com/agent/install.sh
```


## 安全建议

- 后台开启 MFA。
- 不要公开 Agent Token。
- 备份文件是加密备份，密码要单独保存。
- 自定义域名绑定后，继续保持 `workers.dev` 关闭。
- 国内服务器如果下载慢，可以在后台生成命令时配置自己的 GitHub 代理或自托管 Agent 二进制。
