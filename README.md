# KorDataFeed Naver Shopping MCP Server

[![MCP Protocol](https://img.shields.io/badge/MCP-2025--03--26-blue.svg)](https://modelcontextprotocol.io)
[![Transport](https://img.shields.io/badge/Transport-Streamable%20HTTP%20%2F%20Stdio-brightgreen.svg)](https://api.kordatafeed.com/mcp)
[![Tools](https://img.shields.io/badge/Tools-5%20Real--Time%20Naver%20APIs-orange.svg)](#available-tools)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Official **Remote Model Context Protocol (MCP) Server** for real-time **South Korea Naver Shopping** e-commerce intelligence by **[KorDataFeed](https://kordatafeed.com)**.

Connect **Claude Desktop, Cursor, Windsurf, VS Code Copilot, Claude Code**, or any MCP-compatible AI agent directly to **`https://api.kordatafeed.com/mcp`** to query live Naver Shopping search rankings (ad vs. organic), cross-marketplace price parity (Coupang / 11st / Gmarket / SSG), SmartStore & BrandStore per-variant real-time inventory, regular coupons + 7-tier NPay net effective prices, and hidden brand mega coupons.

- **Remote MCP Endpoint (Streamable HTTP)**: `https://api.kordatafeed.com/mcp`
- **Free Trial (30 Credits, Instant Self-Serve)**: `https://api.kordatafeed.com/app/`
- **High-Volume / Enterprise Keys & Custom Feeds**: Telegram [`@shopee_naver_api`](https://t.me/shopee_naver_api) | Email [`data@kordatafeed.com`](mailto:data@kordatafeed.com)
- **Zero-Risk Billing**: `tools/list` is public (no API Key needed); 180-second duplicate cache hits are **0 credits**; upstream failures/timeouts trigger **automatic instant credit refund (0 charge)**.

---

## Available Tools

| Tool Name | Credits | Capability |
| --- | :---: | --- |
| `naver_shopping_search` | 2 / page | Real-time Naver Shopping search rankings (~40–50 items/page), separating **sponsored ads (`is_ad`) vs. organic ranks**, list/sale KRW prices, review scores, store grades, BrandStore flags, and delivery SLA. |
| `naver_price_parity` | 2 / page | Cross-marketplace SKU price parity (~40 catalog items/page) comparing **Coupang, 11st, Gmarket, SSG, Auction**, and Naver sellers (`low_price_krw`, `high_price_krw`, `mall_count`, `sellers[]`). |
| `naver_smartstore_detail` | 1 / SKU | SmartStore & BrandStore SKU details + **exact per-variant stock (`variants[].stock_quantity`)**, addon prices, shipping thresholds, review distribution, plus `channel_uid` & `category_id`. |
| `naver_coupon_npay` | 1 / SKU | Regular store coupons + **7-tier NPay point rebates** (`base`, `paymoney`, `bankbook`, `membership`, `plcc_card`, `review_text`, `review_photo`), card promos, and calculated **`net_effective_price_krw`**. |
| `naver_hidden_mega_coupon` | 1 / SKU | Hidden brand mega coupons, platform event threshold coupons, and store-follow coupons (discount amount/rate, minimum order spend, membership exclusivity, validity window). |

> **Pro Tip for AI Agents**: Call `naver_smartstore_detail` first to extract `data.channel_uid` and `data.category_id`, then pass them to `naver_coupon_npay` and `naver_hidden_mega_coupon` for fast 1-hop lookups (or pass `auto_resolve_channel: true`).

---

## Quick Start (One-Click Client Configuration)

### 1. Get Your Free API Key (30 Free Trial Credits)
1. Register at **[https://api.kordatafeed.com/app/](https://api.kordatafeed.com/app/)** (30 free trial credits included immediately).
2. Generate an API Key (`kdf_live_...`) in the dashboard.
3. For high-QPS / wholesale credit bundles, contact Telegram **`@shopee_naver_api`** or **`data@kordatafeed.com`**.

---

### 2. Cursor (`~/.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "kordatafeed-naver": {
      "url": "https://api.kordatafeed.com/mcp",
      "headers": {
        "X-API-Key": "kdf_live_YOUR_API_KEY"
      }
    }
  }
}
```

### 3. Windsurf (`~/.codeium/windsurf/mcp_config.json`)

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

### 4. Claude Desktop (`claude_desktop_config.json`)

Use `mcp-remote` (zero repo clone required):

```json
{
  "mcpServers": {
    "kordatafeed-naver": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://api.kordatafeed.com/mcp",
        "--header",
        "X-API-Key: kdf_live_YOUR_API_KEY"
      ]
    }
  }
}
```

Or run the bundled zero-dependency Node.js 18+ Stdio bridge (`src/stdio-proxy.mjs`):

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

### 5. VS Code / GitHub Copilot (`.vscode/mcp.json`)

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

### 6. Claude Code CLI

```bash
claude mcp add --transport http kordatafeed-naver https://api.kordatafeed.com/mcp \
  --header "X-API-Key: kdf_live_YOUR_API_KEY"
```

---

## Verify Live Endpoint (No API Key Required for Discovery)

```bash
# 1. Health & Server Metadata
curl -s https://api.kordatafeed.com/mcp

# 2. List All 5 Tools (Public)
curl -s -X POST https://api.kordatafeed.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Authentication supports either `X-API-Key: kdf_live_...` or `Authorization: Bearer kdf_live_...`.

---

## 한국어 안내 (Korean Quick Guide)

**KorDataFeed 네이버 쇼핑 실시간 MCP 서버**는 AI 에이전트(Claude, Cursor, Windsurf 등)가 한국 네이버 쇼핑 데이터를 즉시 조회할 수 있도록 지원하는 공식 원격 MCP 서버입니다.

- **원격 엔드포인트 (Streamable HTTP)**: `https://api.kordatafeed.com/mcp`
- **지원 기능 (5대 도구)**:
  1. `naver_shopping_search`: 네이버 쇼핑 실시간 검색 순위 (광고/자연 노출 구분, 가격/리뷰/배송 정보)
  2. `naver_price_parity`: 쿠팡·11번가·G마켓·SSG 등 타 플랫폼 동일 상품 가격 비교
  3. `naver_smartstore_detail`: 스마트스토어·브랜드스토어 상품 상세 및 **옵션별 실시간 정확 재고**
  4. `naver_coupon_npay`: 일반 쿠폰 + **7단계 NPay 적립 포인트** 기반 실구매가(`net_effective_price_krw`) 계산
  5. `naver_hidden_mega_coupon`: 브랜드 히든 메가 쿠폰 및 알림받기/이벤트 쿠폰 조회
- **무료 체험**: [https://api.kordatafeed.com/app/](https://api.kordatafeed.com/app/) 가입 즉시 **30 크레딧 무료 제공** (180초 동일 파라미터 캐시 0 차감, 오류 시 자동 환불)
- **대량 트래픽 / 기업 문의**: Telegram `@shopee_naver_api` | Email `data@kordatafeed.com`

---

## 简体中文指南 (Chinese Quick Guide)

**KorDataFeed Naver 韩国电商实时 MCP Server** 面向跨境卖家、品牌控价团队、量化投研与 AI Agent 开发者，通过标准 Streamable HTTP 协议直连韩国 Naver Shopping 5 大核心实时数据接口：

- **远程直连地址**：`https://api.kordatafeed.com/mcp`（无需本地部署代理，开箱即用）
- **5 大核心工具**：
  1. `naver_shopping_search`：Naver Shopping 搜索排名（精准区分广告位 `is_ad` 与自然排名）
  2. `naver_price_parity`：Naver 跨平台同款比价（含 Coupang / 11st / Gmarket / SSG 全网报价）
  3. `naver_smartstore_detail`：SmartStore / BrandStore 单品详情 + 全子规格精确实时库存
  4. `naver_coupon_npay`：常规优惠券 + 7 档 NPay 积分返还 + 实付净价核算
  5. `naver_hidden_mega_coupon`：隐藏品牌大额活动券、满减券与关注领券
- **免费试用**：前往 **[https://api.kordatafeed.com/app/](https://api.kordatafeed.com/app/)** 注册即送 **30 次免费试用点数**（180 秒重复缓存命中 0 扣费，上游异常自动秒退）
- **大流量 Key / 企业定制**：联系 Telegram **`@shopee_naver_api`** 或邮箱 **`data@kordatafeed.com`**

---

## License

MIT License — see [LICENSE](./LICENSE).
