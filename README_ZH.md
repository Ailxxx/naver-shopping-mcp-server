# KorDataFeed Naver Shopping MCP Server（简体中文文档）

> 🌐 **Language**: [English](./README.md) | **简体中文**

[![Glama MCP Server](https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server/badge)](https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server)
[![Official MCP Registry](https://img.shields.io/badge/Official_MCP_Registry-active-0ea5e9.svg)](https://registry.modelcontextprotocol.io/v0/servers?search=naver-shopping-mcp-server)
[![MCP Protocol](https://img.shields.io/badge/MCP-2025--03--26-blue.svg)](https://modelcontextprotocol.io)
[![Transport](https://img.shields.io/badge/Transport-Streamable%20HTTP%20%2F%20Stdio-brightgreen.svg)](https://api.kordatafeed.com/mcp)
[![Tools](https://img.shields.io/badge/Tools-5%20Real--Time%20Naver%20APIs-orange.svg)](#可用工具列表)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**[KorDataFeed](https://kordatafeed.com)** 官方托管的 **韩国 Naver Shopping & SmartStore 实时数据远程 MCP 服务器（Remote MCP Server）**，专为应对 **2026 年 7 月 31 日 Naver 官方购物搜索 Open API（`shop.json`）永久停服** 打造。

支持 **Cursor、Claude Desktop、Cline、n8n、Windsurf、VS Code Copilot、Claude Code** 及任意 MCP 兼容 AI Agent 通过标准 **`streamable-http`** 协议直接连接 **`https://api.kordatafeed.com/mcp`**——**零本地代理部署、零韩国住宅 IP 折腾、无需处理 418 风控**。

| 快速导航 | 链接 / 联系方式 |
| :--- | :--- |
| **官方网站** | **[https://kordatafeed.com](https://kordatafeed.com)** |
| **自助 API 控制台（注册即送 30 试用点）** | **[https://api.kordatafeed.com](https://api.kordatafeed.com)**（[立即领取 30 免费点数](https://api.kordatafeed.com/app/?mode=register&tab=api&lang=zh-CN)） |
| **Remote MCP 远程端点 (`streamable-http`)** | `https://api.kordatafeed.com/mcp` |
| **官方 MCP Registry ID** | [`io.github.Ailxxx/naver-shopping-mcp-server`](https://registry.modelcontextprotocol.io/v0/servers?search=naver-shopping-mcp-server) |
| **Glama MCP 目录页** | [glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server](https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server) |
| **大流量 Key / 企业级定制直联** | 邮箱 **[`data@kordatafeed.com`](mailto:data@kordatafeed.com)** ｜ Telegram **[`@shopee_naver_api`](https://t.me/shopee_naver_api)** |

---

<!-- KDF_LIVE_BENCHMARK_ZH_START -->
## 实弹盲测对比 & 快速试用（无惧 2026-07-31 官方 API 停服）

> **2026-07-31 Naver 官方购物 Open API（`shop.json`）停服迁移提醒**：Naver 旧版官方购物搜索接口将于 **2026 年 7 月 31 日**永久停服。**KorDataFeed** 零停服影响，直连替代（精准区分 `is_ad` 广告位与自然排名，无 1,000 条截断上限，完整覆盖 SmartStore/BrandStore 深度字段）。

### 同题实弹盲测对比（真实 `brand.naver.com` 在售 SKU）

基于完全相同的 BrandStore 实盘商品（[`dailylike/5304266139`](https://brand.naver.com/dailylike/products/5304266139) 与 [`popofancy/11314548029`](https://brand.naver.com/popofancy/products/11314548029)）同题盲测对比：

| 生产核心能力 | KorDataFeed（实盘验真） | 常见 Naver 竞品抓取器（同题实测） |
| :--- | :--- | :--- |
| **`dailylike` 210 子规格精确库存** | **完整返回 210 / 210 个子规格**（`177` 个在售，逐项 `stock_quantity` 与加价） | **5 家中 0 家返回子规格**（`options: null`、仅汇总库存，或 `brand.naver.com` 直接 `HTTP 404`） |
| **`popofancy` 隐藏 `알림받기` 下载券** | **完整捕获**（`TALK_FRIEND` 3% 关注领券、满 `20,000 KRW` 门槛、`policy_no` 与有效期） | **5 家中 4 家漏抓**隐藏关注券（店铺数据为空、缺券字段或直接 `404`） |
| **7 档 NPay 净价 & 原生未清洗报文** | **完整 7 档 NPay 实付净价**（`12,900 -> 10,815 KRW`）+ **`include_raw=true`** 原生报文 0 加价 | 缺失 NPay 分档仅返标价；不支持无损原生上游 JSON 透传 |
| **计费与稳定性** | **仅 `HTTP 200` 扣费**（失败自动原子退点 · `180s` 同参缓存 `0` 扣费 · Direct API `$0` 启动费） | 高起步费（`$0.005/次`）、`$4.99–$10/1K` 多层叠加收费，或 30 天成功率仅 `65.6%` / 频繁超时 |

### 三大一键接入入口

- 🚀 **Direct REST API 自助控制台（注册送 30 免费试用点 · 0 启动费）**：[https://api.kordatafeed.com/app/?mode=register&tab=api&lang=zh-CN](https://api.kordatafeed.com/app/?mode=register&tab=api&lang=zh-CN)
- 💳 **Apify Store 按结果计费（`$2.99–$3.99/1K`，`$0.0005` 固定启动费 — 仅为 `$0.005/GB` 竞品的 1/10）**：[https://apify.com/kordatafeed](https://apify.com/kordatafeed)
- 💬 **日 10 万~100 万+ QPD 批发价 / 发 1 条 SKU 链接 5 秒出原生 JSON 验货**：Telegram [`@shopee_naver_api`](https://t.me/shopee_naver_api) ｜ 邮箱 [`data@kordatafeed.com`](mailto:data@kordatafeed.com)
<!-- KDF_LIVE_BENCHMARK_ZH_END -->

---

## 为什么选择 KorDataFeed？（2026-07-31 `shop.json` 停服无损替代）

2026 年 7 月 31 日起，Naver 旧版购物搜索接口（`openapi.naver.com/v1/search/shop.json`）正式停止服务且不迁入 NAVER API HUB；即便在停服前，官方接口也从未开放广告位标识、单品子规格库存、NPay 积分返还与隐藏关注券。**KorDataFeed** 通过一套实时 MCP & REST 网关补齐全部核心能力：

- **2026-07-31 官方 `shop.json` 停服无损替代**：实时关键词检索（支持 `rel`、`price_asc`、`price_dsc`、`review`、`date` 排序及 `min_price`/`max_price` 价格区间），显式分离**付费广告位（`is_ad: true`）与自然排名**，不受 1,000 条旧接口上限约束。
- **210+ SmartStore / BrandStore 子规格实时精确库存**：完整提取单品下所有颜色/尺码/套装组合的实时余量（`variants[].stock_quantity`）、选项加价（`addon_price_krw`）、包邮门槛与星级评价分布，而非粗粒度 `in_stock` 布尔值。
- **完整 7 档 NPay 积分与真实净到手价**：自动计算常规店铺券 + 7 档 Naver Pay 返点（`base`、`paymoney`、`bankbook`、`membership`、`plcc_card`、`review_text`、`review_photo`）及银行卡活动，直接核算买方真实体感价（`net_effective_price_krw`）。
- **隐藏可领大额券（`TALK_FRIEND` / `알림받기` 关注券与品牌日券）**：穿透提取普通页面看不到的店铺关注券、复购券、Plus 会员专享券及品牌日大额满减政策（含 `policy_no`、最低消费门槛与有效期）。
- **原生未清洗 Naver JSON 透传（`include_raw: true`）**：全部 5 个工具均支持开启 `include_raw: true`，在**同一计费点数内无损附带 Naver 原始上游报文**，方便量化投研、MAP 品牌控价与自定义 ETL 入湖。
- **零风险计费保障**：`initialize` 与 `tools/list` 公开免 Key 验证；**180 秒内同参缓存命中 0 扣费**；上游超时或波动（`503`/`504`）**自动原子秒退点数（0 扣费）**。

---

## 可用工具列表

以下 5 大实时工具已部署在 `https://api.kordatafeed.com/mcp`（`protocolVersion: 2025-03-26`，Streamable HTTP）：

| 工具名称 | 消耗点数 | 核心能力与返回字段 |
| :--- | :---: | :--- |
| `naver_shopping_search` | 2 点 / 页 | Naver Shopping 实时搜索排名（约 40–80 条/页），显式拆分 **广告位（`is_ad`）与自然排名**，含标价/折后价（KRW）、评分与评论数、店铺等级、1P BrandStore 标记、极速达 SLA，支持 `include_raw: true`。 |
| `naver_price_parity` | 2 点 / 页 | 跨平台同款比价（约 40 条聚合卡/页），基于 `catalog_id` 横向对比 **Coupang（库胖）、11st、Gmarket、SSG、Auction** 及 Naver 卖家报价（`low_price_krw`、`high_price_krw`、`mall_count`、`sellers[]`），支持 `include_raw`。 |
| `naver_smartstore_detail` | 1 点 / SKU | SmartStore & BrandStore 单品详情 + **210+ 子规格选项级精确库存（`variants[].stock_quantity`）**、选项加价、运费规则、评价分布、`channel_uid`、`category_id` 与 `include_raw`。 |
| `naver_coupon_npay` | 1 点 / SKU | 常规店铺券 + **完整 7 档 NPay 积分返还**（`base`、`paymoney`、`bankbook`、`membership`、`plcc_card`、`review_text`、`review_photo`）、信用卡活动、自动核算 **`net_effective_price_krw`**，支持 `include_raw`。 |
| `naver_hidden_mega_coupon` | 1 点 / SKU | **隐藏可领大额券**：`TALK_FRIEND` / `알림받기` 关注领券、品牌日满减大额券与平台活动券（折扣额/比例、门槛、会员限制、有效期），支持 `include_raw`。 |

> **AI Agent 调用提速技巧**：建议先调用 `naver_smartstore_detail` 提取 `data.channel_uid` 和 `data.category_id`，再传入 `naver_coupon_npay` 与 `naver_hidden_mega_coupon` 实现 **1-hop 极速直出**（也可直接传 `auto_resolve_channel: true` 由服务端自动解析）。

---

## 快速开始：主流客户端一键配置

### 第一步：免费领取 30 试用点
1. 前往 **[https://api.kordatafeed.com/app/?mode=register&tab=api&lang=zh-CN](https://api.kordatafeed.com/app/?mode=register&tab=api&lang=zh-CN)** 完成邮箱注册（立送 **30 免费试用点**，无需绑卡）。
2. 在控制台创建并复制你的 API Key（`kdf_live_...`）。
3. 如需高并发 QPS、大流量批发点数或每日全量 Parquet 数仓，请联系 **[`data@kordatafeed.com`](mailto:data@kordatafeed.com)** 或 Telegram **[`@shopee_naver_api`](https://t.me/shopee_naver_api)**。

---

### Cursor (`~/.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "kordatafeed-naver": {
      "type": "streamable-http",
      "url": "https://api.kordatafeed.com/mcp",
      "headers": {
        "X-API-Key": "kdf_live_YOUR_API_KEY"
      }
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

使用 `mcp-remote` 直连远程端点（无需克隆本仓库）：

```json
{
  "mcpServers": {
    "kordatafeed-naver": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://api.kordatafeed.com/mcp",
        "--transport",
        "http-only",
        "--header",
        "X-API-Key: kdf_live_YOUR_API_KEY"
      ]
    }
  }
}
```

或使用本仓库自带的零依赖 Node.js 18+ Stdio 桥接脚本（`src/stdio-proxy.mjs`）：

```json
{
  "mcpServers": {
    "kordatafeed-naver": {
      "command": "node",
      "args": ["/path/to/naver-shopping-mcp-server/src/stdio-proxy.mjs"],
      "env": {
        "KORDATAFEED_API_KEY": "kdf_live_YOUR_API_KEY"
      }
    }
  }
}
```

### Cline (`cline_mcp_settings.json`)

```json
{
  "mcpServers": {
    "kordatafeed-naver": {
      "type": "streamableHttp",
      "url": "https://api.kordatafeed.com/mcp",
      "headers": {
        "X-API-Key": "kdf_live_YOUR_API_KEY"
      },
      "disabled": false,
      "autoApprove": [
        "naver_shopping_search",
        "naver_price_parity",
        "naver_smartstore_detail",
        "naver_coupon_npay",
        "naver_hidden_mega_coupon"
      ]
    }
  }
}
```

### n8n（AI Agent — MCP Client Tool 节点）

在 n8n AI Agent 工作流中添加 **MCP Client Tool** 节点，选择 **HTTP Streamable** 传输并配置 Header Auth（`X-API-Key: kdf_live_YOUR_API_KEY`）：

```json
{
  "type": "@n8n/n8n-nodes-langchain.mcpClientTool",
  "parameters": {
    "endpointUrl": "https://api.kordatafeed.com/mcp",
    "serverTransport": "httpStreamable",
    "authentication": "headerAuth",
    "headers": {
      "X-API-Key": "kdf_live_YOUR_API_KEY"
    },
    "include": "all"
  }
}
```

### Windsurf / VS Code Copilot / Claude Code CLI

- **Windsurf (`~/.codeium/windsurf/mcp_config.json`)**：设置 `"serverUrl": "https://api.kordatafeed.com/mcp"` 与 `"headers": { "X-API-Key": "kdf_live_YOUR_API_KEY" }`。
- **VS Code Copilot (`.vscode/mcp.json`)**：设置 `"type": "http"`、`"url": "https://api.kordatafeed.com/mcp"` 与 `"headers": { "X-API-Key": "kdf_live_YOUR_API_KEY" }`。
- **Claude Code CLI**：
  ```bash
  claude mcp add --transport http kordatafeed-naver https://api.kordatafeed.com/mcp \
    --header "X-API-Key: kdf_live_YOUR_API_KEY"
  ```

---

## 验证在线端点（工具发现免 API Key）

```bash
# 1. MCP Initialize 握手校验
curl -s -X POST https://api.kordatafeed.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1.0"}}}'

# 2. 公开拉取全部 5 大实时工具 Schema
curl -s -X POST https://api.kordatafeed.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'
```

`tools/call` 鉴权同时兼容 `X-API-Key: kdf_live_...` 与 `Authorization: Bearer kdf_live_...`。

---

## 官方入口与企业级对接

- **官方网站 & 中文技术指南**：[https://kordatafeed.com](https://kordatafeed.com) ｜ [https://kordatafeed.com/zh/naver-crawler-api](https://kordatafeed.com/zh/naver-crawler-api)
- **自助 API 控制台（30 免费试用点）**：[https://api.kordatafeed.com/app/](https://api.kordatafeed.com/app/?mode=register&tab=api&lang=zh-CN) ｜ Swagger 文档：[https://api.kordatafeed.com/docs](https://api.kordatafeed.com/docs)
- **Naver 爬虫替代 & 离线评估样本仓**：[https://github.com/Ailxxx/naver-shopping-scraper](https://github.com/Ailxxx/naver-shopping-scraper)
- **日十万~百万级高并发 QPS / 定制 Parquet 日更数仓**：邮箱 [`data@kordatafeed.com`](mailto:data@kordatafeed.com) ｜ Telegram [`@shopee_naver_api`](https://t.me/shopee_naver_api)

---

## License

MIT License — 详见 [LICENSE](./LICENSE)。
