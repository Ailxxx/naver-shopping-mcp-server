# KorDataFeed Naver Shopping MCP Server

> 🌐 **Language**: **English** | [**简体中文文档 (README_ZH.md)**](./README_ZH.md)

[![Glama MCP Server](https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server/badge)](https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server)
[![Official MCP Registry](https://img.shields.io/badge/Official_MCP_Registry-active-0ea5e9.svg)](https://registry.modelcontextprotocol.io/v0/servers?search=naver-shopping-mcp-server)
[![MCP Protocol](https://img.shields.io/badge/MCP-2025--03--26-blue.svg)](https://modelcontextprotocol.io)
[![Transport](https://img.shields.io/badge/Transport-Streamable%20HTTP%20%2F%20Stdio-brightgreen.svg)](https://api.kordatafeed.com/mcp)
[![Tools](https://img.shields.io/badge/Tools-5%20Real--Time%20Naver%20APIs-orange.svg)](#available-tools)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Official **Remote Model Context Protocol (MCP) Server** for real-time **South Korea Naver Shopping & SmartStore** e-commerce intelligence by **[KorDataFeed](https://kordatafeed.com)** — built as a seamless, production-grade replacement ahead of the **Naver Official Shopping Open API (`shop.json`) 2026-07-31 sunset**.

Connect **Cursor, Claude Desktop, Cline, n8n, Windsurf, VS Code Copilot, Claude Code**, or any MCP-compatible AI agent directly to **`https://api.kordatafeed.com/mcp`** via **Streamable HTTP** — zero local proxy, zero Korean IP infrastructure required.

| Quick Links | URL / Contact |
| --- | --- |
| **Official Website** | **[https://kordatafeed.com](https://kordatafeed.com)** |
| **Self-Serve API & Portal** | **[https://api.kordatafeed.com](https://api.kordatafeed.com)** ([30 Free Trial Credits Dashboard](https://api.kordatafeed.com/app/?mode=register&tab=api&lang=en)) |
| **Remote MCP Endpoint (`streamable-http`)** | `https://api.kordatafeed.com/mcp` |
| **Official MCP Registry ID** | [`io.github.Ailxxx/naver-shopping-mcp-server`](https://registry.modelcontextprotocol.io/v0/servers?search=naver-shopping-mcp-server) |
| **Glama MCP Connector** | [glama.ai/mcp/connectors/io.github.Ailxxx/naver-shopping-mcp-server](https://glama.ai/mcp/connectors/io.github.Ailxxx/naver-shopping-mcp-server) |
| **Glama MCP Directory** | [glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server](https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server) |
| **Enterprise / Wholesale Direct** | Email **[`data@kordatafeed.com`](mailto:data@kordatafeed.com)** \| Telegram **[`@shopee_naver_api`](https://t.me/shopee_naver_api)** |

---

<!-- KDF_LIVE_BENCHMARK_START -->
## Live Benchmark & Quick Try (2026-07-31 Naver API Sunset Ready)

> **2026-07-31 Naver Official Shopping Open API (`shop.json`) Sunset Notice:** Naver's legacy Shopping Search Open API shuts down permanently on **July 31, 2026**. **KorDataFeed** is unaffected and provides a zero-downtime drop-in replacement (organic vs. `is_ad` ranking, no 1,000-item cap, plus full SmartStore/BrandStore depth).

### Live Blind Benchmark (`brand.naver.com` Production SKUs)

Tested head-to-head on identical live BrandStore SKUs ([`dailylike/5304266139`](https://brand.naver.com/dailylike/products/5304266139) & [`popofancy/11314548029`](https://brand.naver.com/popofancy/products/11314548029)):

| Production Capability | KorDataFeed (Live Verified) | Common Naver Scrapers (Blind-Tested) |
| :--- | :--- | :--- |
| **210-Option Variant Stock (`dailylike`)** | **210 / 210 exact child SKUs** (`177` in stock, per-option `stock_quantity` & `addon_price_krw`) | **0 / 5 returned variants** (`options: null`, coarse total only, or `HTTP 404` on `brand.naver.com`) |
| **Hidden `알림받기` Voucher (`popofancy`)** | **Captured** (`TALK_FRIEND` 3% downloadable coupon, `20,000 KRW` min spend, `policy_no`, expiry) | **4 / 5 missed** hidden follower coupons (empty store data, missing fields, or `HTTP 404`) |
| **7-Tier NPay Net Price & Raw JSON** | **Full 7-tier NPay waterfall** (`12,900 -> 10,815 KRW` net) + **`include_raw=true`** unmodified JSON (`0` surcharge) | Missing NPay tiers / sticker price only; no unmodified raw upstream JSON passthrough |
| **Billing & Reliability** | **Charge only on `HTTP 200`** (auto-refund on failure · `180s` cache `0` cost · `$0` Direct API start fee) | High start fees (`$0.005/run`), `$4.99-$10/1K` stacked surcharges, or `65.6%` 30-day success / timeouts |

### Quick Try & Instant Onboarding

- 🚀 **Direct REST API (30 Free Trial Credits · Zero Start Fee):** [https://api.kordatafeed.com/app/?mode=register&tab=api&lang=en](https://api.kordatafeed.com/app/?mode=register&tab=api&lang=en)
- 💳 **Pay-Per-Event on Apify (`$2.99–$3.99/1K`, `$0.0005` flat start — 10x lower than `$0.005/GB` actors):** [https://apify.com/kordatafeed](https://apify.com/kordatafeed)
- 💬 **100K–1M+ QPD Volume Pricing / 5-Sec Raw JSON Proof (Send 1 SKU URL):** Telegram [`@shopee_naver_api`](https://t.me/shopee_naver_api) | Email [`data@kordatafeed.com`](mailto:data@kordatafeed.com)
<!-- KDF_LIVE_BENCHMARK_END -->

---

## Why KorDataFeed? (Post-2026-07-31 Naver Shopping API Replacement)

Naver's legacy Shopping Open API (`openapi.naver.com/v1/search/shop.json`) is **sunsetting on July 31, 2026** — and even before deprecation, it never exposed ad vs. organic flags, per-variant stock, NPay point stacks, or downloadable hidden coupons. **KorDataFeed** closes every gap in one real-time MCP & REST layer:

- **Drop-In Replacement for Naver Official Shopping Open API (2026-07-31 Sunset)**: Structured real-time search rankings (`rel`, `price_asc`, `price_dsc`, `review`, `date`, `min_price`, `max_price`) with explicit **sponsored ad (`is_ad`) vs. organic rank** separation — no 1,000-item truncation ceiling.
- **210+ SmartStore Option-Level Variant Stock**: Extracts **exact per-option / multi-dimensional combination inventory** (`variants[].stock_quantity`) across 210+ SmartStore & BrandStore SKU variants, including option addon prices, delivery fees, and review distributions — not coarse in-stock booleans.
- **Full 7-Tier NPay Net Effective Price**: Automatically computes regular store coupons plus all **7 Naver Pay point rebate tiers** (`base`, `paymoney`, `bankbook`, `membership`, `plcc_card`, `review_text`, `review_photo`) and card promos to output the true buyer checkout price (`net_effective_price_krw`).
- **Hidden Downloadable Coupons (`TALK_FRIEND` / `알림받기` & Brand Mega Coupons)**: Surfaces concealed storefront follow coupons (`TALK_FRIEND` / `알림받기`), brand mega event coupons, minimum order thresholds, membership exclusivity, and expiration windows that standard scrapers miss.
- **Raw Unmodified Naver JSON (`include_raw: true`)**: Every tool supports `include_raw: true` to return the **original unmodified upstream Naver JSON** alongside clean normalized fields — ideal for quant funds, MAP/brand-protection pipelines, and custom ETL.
- **Zero-Risk Billing**: `initialize` and `tools/list` are public (no API key required); 180-second duplicate cache hits cost **0 credits**; upstream timeouts/failures trigger **automatic instant credit refund (0 charge)**.

---

## Available Tools

All 5 tools are live on `https://api.kordatafeed.com/mcp` (`protocolVersion: 2025-03-26`, Streamable HTTP):

| Tool Name | Credits | Key Capabilities & Outputs |
| --- | :---: | --- |
| `naver_shopping_search` | 2 / page | Real-time Naver Shopping search rankings (~40–50 items/page), distinguishing **sponsored ads (`is_ad`) vs. organic positions**, list/sale KRW prices, review counts & ratings, store grades, BrandStore flags, delivery SLA, and optional **`include_raw: true`** unmodified JSON. |
| `naver_price_parity` | 2 / page | Cross-marketplace SKU price parity (~40 catalog items/page) comparing identical SKUs across **Coupang, 11st, Gmarket, SSG, Auction**, and Naver sellers (`catalog_id`, `low_price_krw`, `high_price_krw`, `mall_count`, `sellers[]`, `include_raw`). |
| `naver_smartstore_detail` | 1 / SKU | SmartStore & BrandStore SKU details + **exact 210+ option-level variant stock (`variants[].stock_quantity`)**, option surcharges, shipping thresholds, review breakdown, `channel_uid`, `category_id`, and `include_raw`. |
| `naver_coupon_npay` | 1 / SKU | Regular store coupons + **full 7-tier NPay point rebates** (`base`, `paymoney`, `bankbook`, `membership`, `plcc_card`, `review_text`, `review_photo`), card promos, calculated **`net_effective_price_krw`**, and `include_raw`. |
| `naver_hidden_mega_coupon` | 1 / SKU | **Hidden downloadable coupons**: `TALK_FRIEND` / `알림받기` store-follow coupons, brand mega coupons, and platform event threshold coupons (discount amount/rate, min spend, membership rules, validity window, `include_raw`). |

> **Pro Tip for AI Agents**: Call `naver_smartstore_detail` first to extract `data.channel_uid` and `data.category_id`, then pass them into `naver_coupon_npay` and `naver_hidden_mega_coupon` for fast 1-hop lookups (or set `auto_resolve_channel: true`).

---

## Quick Start: One-Click `streamable-http` Configurations

### Step 1 — Claim 30 Free Trial Credits
1. Sign up instantly at **[https://api.kordatafeed.com/app/?mode=register&tab=api&lang=en](https://api.kordatafeed.com/app/?mode=register&tab=api&lang=en)** (30 free trial credits included immediately, no card required).
2. Copy your API key (`kdf_live_...`) from the self-serve dashboard at **[https://api.kordatafeed.com](https://api.kordatafeed.com)**.
3. Need high-QPS throughput, wholesale credit bundles, or daily Parquet feeds? Contact **[`data@kordatafeed.com`](mailto:data@kordatafeed.com)** or Telegram **[`@shopee_naver_api`](https://t.me/shopee_naver_api)**.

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

---

### Claude Desktop (`claude_desktop_config.json`)

Connect directly to the Streamable HTTP endpoint via `mcp-remote` (zero local install):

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

Or use the bundled zero-dependency Node.js 18+ Stdio-to-HTTP bridge (`src/stdio-proxy.mjs`):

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

---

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

---

### n8n (AI Agent — MCP Client Tool Node)

Add an **MCP Client Tool** node to your n8n AI Agent workflow and configure it with **HTTP Streamable** transport (or paste the node parameters JSON below):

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

> In the n8n UI, create a **Header Auth** credential with Name `X-API-Key` and Value `kdf_live_YOUR_API_KEY` (or `Authorization` = `Bearer kdf_live_YOUR_API_KEY`), set Transport to **HTTP Streamable**, and point Endpoint URL to `https://api.kordatafeed.com/mcp`.

#### Ready-to-Import n8n Workflow Template (Hourly 210+ SKU Stock & 7-Tier NPay Monitor)

Want a zero-code scheduled automation without writing a single line of glue code? Import our official open-source n8n workflow JSON directly into any n8n v1.x instance:

- **Workflow JSON**: [`examples/n8n/n8n_naver_sku_stock_npay_monitor.json`](./examples/n8n/n8n_naver_sku_stock_npay_monitor.json) ([Raw URL for Import from URL](https://raw.githubusercontent.com/Ailxxx/naver-shopping-mcp-server/main/examples/n8n/n8n_naver_sku_stock_npay_monitor.json))
- **Pipeline**: `Schedule Trigger (Hourly)` → `POST /api/v1/naver/detail` (210+ option-level SKU stock + 1-hop `channel_uid`) → `POST /api/v1/naver/benefits` (7-tier NPay net effective price) → `Code` (low-stock / OOS & cross-hour net-price delta detection) → `IF` → **Google Sheets** log + **Telegram Bot** HTML alert.
- **Setup**: In n8n, open **Workflows → `...` → Import from URL**, paste the Raw JSON URL above, replace `YOUR_KORDATAFEED_API_KEY` in the `Monitor Config` node (get 30 free trial credits at [https://api.kordatafeed.com](https://api.kordatafeed.com)), attach your Google Sheets & Telegram credentials, and activate! See full guide in [`examples/n8n/README.md`](./examples/n8n/README.md).

---

### Windsurf (`~/.codeium/windsurf/mcp_config.json`)

```json
{
  "mcpServers": {
    "kordatafeed-naver": {
      "serverUrl": "https://api.kordatafeed.com/mcp",
      "headers": {
        "X-API-Key": "kdf_live_YOUR_API_KEY"
      }
    }
  }
}
```

### VS Code / GitHub Copilot (`.vscode/mcp.json`)

```json
{
  "servers": {
    "kordatafeed-naver": {
      "type": "http",
      "url": "https://api.kordatafeed.com/mcp",
      "headers": {
        "X-API-Key": "kdf_live_YOUR_API_KEY"
      }
    }
  }
}
```

### Claude Code CLI

```bash
claude mcp add --transport http kordatafeed-naver https://api.kordatafeed.com/mcp \
  --header "X-API-Key: kdf_live_YOUR_API_KEY"
```

---

## Verify Live Endpoint (No API Key Required for Discovery)

```bash
# 1. MCP Initialize Handshake
curl -s -X POST https://api.kordatafeed.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1.0"}}}'

# 2. List All 5 Real-Time Tools (Public)
curl -s -X POST https://api.kordatafeed.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'
```

Authentication for `tools/call` accepts either `X-API-Key: kdf_live_...` or `Authorization: Bearer kdf_live_...`.

---

## 한국어 안내 (Korean Quick Guide)

**KorDataFeed 네이버 쇼핑 실시간 MCP 서버**는 **2026년 7월 31일 네이버 공식 쇼핑 검색 Open API(`shop.json`) 종료**에 완벽 대응하는 원격 Streamable HTTP MCP 서버입니다.

- **원격 엔드포인트**: `https://api.kordatafeed.com/mcp`
- **핵심 강점**:
  - **2026-07-31 공식 API 종료 완벽 대체**: 광고(`is_ad`)/자연 순위 구분, 1,000건 제한 없는 실시간 검색
  - **210+ 스마트스토어 옵션별 정밀 재고**: 조합형 옵션별 실시간 정확 재고(`variants[].stock_quantity`)
  - **7단계 NPay 실구매가 계산**: 기본·머니·통장·멤버십·PLCC·텍스트/포토 리뷰 적립까지 반영한 `net_effective_price_krw`
  - **히든 다운로드 쿠폰**: `TALK_FRIEND` / `알림받기` 스토어 쿠폰 및 브랜드 메가 쿠폰 실시간 추출
  - **원본 Naver JSON 지원 (`include_raw: true`)**: 정규화 필드와 함께 원본 JSON 무손실 반환
- **공식 홈페이지**: [https://kordatafeed.com](https://kordatafeed.com) | **셀프서비스 API (30 크레딧 무료 체험)**: [https://api.kordatafeed.com/app/](https://api.kordatafeed.com/app/)
- **기업·대량 트래픽 문의**: Email `data@kordatafeed.com` | Telegram `@shopee_naver_api`

---

## 简体中文指南 (Chinese Quick Guide)

**KorDataFeed Naver 韩国电商实时 MCP Server** 是面向 **2026-07-31 Naver 官方 Shopping Open API (`shop.json`) 停服** 的无缝替代方案，通过标准 `streamable-http` 协议为 Cursor、Claude Desktop、Cline、n8n 等 AI Agent 直连韩国 Naver Shopping 5 大核心实时接口：

- **远程直连地址**：`https://api.kordatafeed.com/mcp`（免本地部署，支持 `include_raw: true` 返回未经裁剪的 Naver 原始 JSON）
- **5 大核心能力**：
  1. `naver_shopping_search`：无缝替代官方 `shop.json`，精准区分广告位（`is_ad`）与自然排名
  2. `naver_price_parity`：跨平台同款比价（Coupang / 11st / Gmarket / SSG / Auction 全网底价与卖家报价）
  3. `naver_smartstore_detail`：SmartStore / BrandStore 商品详情 + **210+ 子规格选项级精确实时库存**
  4. `naver_coupon_npay`：常规店铺券 + **完整 7 档 NPay 积分返还** + 实付到手净价（`net_effective_price_krw`）
  5. `naver_hidden_mega_coupon`：隐藏可领券（`TALK_FRIEND` / `알림받기` 关注领券、品牌大额活动满减券）
- **官方入口**：官网 **[https://kordatafeed.com](https://kordatafeed.com)** | 自助 API **[https://api.kordatafeed.com](https://api.kordatafeed.com)**（注册即送 30 免费试用额度：[https://api.kordatafeed.com/app/](https://api.kordatafeed.com/app/)）
- **大客户 / 批量数据流直连**：邮箱 **[`data@kordatafeed.com`](mailto:data@kordatafeed.com)** | Telegram **[`@shopee_naver_api`](https://t.me/shopee_naver_api)**

---

## Links & Enterprise Contact

- **Official Website & Custom Parquet Data Feeds**: [https://kordatafeed.com](https://kordatafeed.com)
- **Self-Serve API & Developer Portal**: [https://api.kordatafeed.com](https://api.kordatafeed.com) ([Sign up for 30 free trial credits](https://api.kordatafeed.com/app/))
- **Official MCP Registry**: [`io.github.Ailxxx/naver-shopping-mcp-server`](https://registry.modelcontextprotocol.io/v0/servers?search=naver-shopping-mcp-server)
- **Glama MCP Listing**: [https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server](https://glama.ai/mcp/servers/@Ailxxx/naver-shopping-mcp-server)
- **Enterprise / Hedge Fund / Wholesale API Inquiries**: Email **[`data@kordatafeed.com`](mailto:data@kordatafeed.com)** | Telegram **[`@shopee_naver_api`](https://t.me/shopee_naver_api)**

---

## License

MIT License — see [LICENSE](./LICENSE).
