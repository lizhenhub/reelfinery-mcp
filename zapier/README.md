# Reelfinery Zapier 集成 — 上线手册

目标：进 Zapier App Directory（免费、身份门槛=非制裁国，大陆公司可入驻）→ 用户在 Zap 里直接生成媒体 →
**Zapier MCP 自动把这些 action 暴露给 Claude/ChatGPT 用户**（借 Zapier 已过审的管道进两大生态）。

## 服务端依赖（已上线）

- `GET  /api/v1/me`    — 校验 API key（Zapier auth test）
- `POST /api/v1/call`  — `{tool, args}` 调用白名单工具（同 Studio 白名单，成功才扣费）
- `GET  /api/v1/tools` — 工具清单
- 鉴权：`Authorization: Bearer rfk_…`（账户 API key，登录 reelfinery.com → Account 页可见）

## 一次性准备（用户操作，约 10 分钟）

1. `cd zapier && npm install`
2. `npx zapier login`（注册/登录 zapier.com 账号）
3. `npx zapier register "Reelfinery"` → 生成 app id 写入 `.zapierapprc`
4. `npx zapier push` → 私有版本推送成功

## 上架硬性门槛（官方要求，逐条过）

- [ ] **3 个真实用户**各建 1 条 live Zap（分享链接：Zapier 后台 Manage → Sharing）
- [ ] **每个 action** 都要有 1 条成功运行的 Zap（自己在管理员账号建 4 条测试 Zap）
- [ ] **1 个 connected account**（测试 auth）
- [ ] 测试账号：在 reelfinery.com 建一个不过期的测试账户，邮箱 `integration-testing@zapier.com`
- [ ] API 文档链接可访问（reelfinery.com/docs/ 增补 v1 REST 章节）
- [ ] 全英文 listing（name/description/logo/截图）

然后后台 `Submit for Review`（约 1 周回复）→ 过审后 **90 天 Beta 标签** → 转正式。

## 视频类（v2 待做）

视频是分钟级异步 job，Zapier action 30 秒超时。方案：`create_video_job` action +
REST Hook trigger（服务端在 job 完成时 POST 回 Zapier hook URL）。v1 先上秒级四件套。

## 风险与合规

- Zapier 禁止**集成内交易**：我们的 action 只做生成，付费全在 reelfinery.com 站外完成 ✅
- 成功才扣费 + 免费报价 action（estimate_cost），合规叙事一致 ✅
- 大陆公司不在美国制裁名单 ✅（Anthropic/OpenAI 的地区墙不适用于 Zapier）
