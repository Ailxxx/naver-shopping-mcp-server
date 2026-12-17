# n8n Workflow Template: Naver SmartStore 210+ SKU Stock & 7-Tier NPay Net Price Monitor

Ready-to-import **n8n** workflow JSON (`n8n_naver_sku_stock_npay_monitor.json`) for automated hourly monitoring of **Naver SmartStore (3P)** and **Naver BrandStore (1P)** products — built by **[KorDataFeed](https://kordatafeed.com)** ahead of the **Naver Shopping Open API (`shop.json`) 2026-07-31 sunset**.

## What This n8n Workflow Automates

```text
Schedule Trigger (Every 1 Hour)
  └─▶ Monitor Config (URL, thresholds, API key placeholder)
        └─▶ HTTP Request 1: POST https://api.kordatafeed.com/api/v1/naver/detail
              (Extracts exact 210+ option-level stock + channel_uid + category_id)
              └─▶ HTTP Request 2: POST https://api.kordatafeed.com/api/v1/naver/benefits
                    (1-hop lookup: regular coupons + 7-tier NPay points + net_effective_price_krw)
                    └─▶ Code Node: Detects low-stock / OOS variants & cross-hour net price swings
                          └─▶ IF Alert Triggered?
                                ├─▶ True  ──▶ Google Sheets (Append Alert Log) + Telegram Bot (HTML Alert)
                                └─▶ False ──▶ No Alert Needed
```

## One-Click Import into n8n (2 Minutes)

1. **Claim 30 Free Trial Credits** (no card required): Sign up at **[https://api.kordatafeed.com/app/](https://api.kordatafeed.com/app/)** and mint your `kdf_live_...` API key.
2. **Download the Workflow JSON**:
   - Raw JSON URL: [`n8n_naver_sku_stock_npay_monitor.json`](https://raw.githubusercontent.com/Ailxxx/naver-shopping-mcp-server/main/examples/n8n/n8n_naver_sku_stock_npay_monitor.json)
3. **Import in n8n**:
   - Open your n8n workspace → **Workflows** → **Add Workflow** → top-right **`...` menu** → **Import from File** (or **Import from URL** using the raw GitHub URL above).
4. **Configure 3 Placeholders**:
   - Open the **`Monitor Config`** node and replace `YOUR_KORDATAFEED_API_KEY` with your live key, set your target `product_url`, thresholds (`low_stock_threshold`, `target_net_price_krw`, `price_change_alert_pct`), and `YOUR_TELEGRAM_CHAT_ID`.
   - Attach your **Google Sheets OAuth2** credential (replace `YOUR_GOOGLE_SHEET_ID`) and **Telegram Bot API** credential.
5. **Click `Test workflow` → Activate!**

## Billing & High-Volume Channel

- **Cost per hourly check**: 2 credits total (`1` for `/detail` + `1` for `/benefits`). Charged on HTTP 200 only; upstream errors auto-refund; 180s duplicate hits cost `0` credits.
- **Need 100K–10M+ daily calls, dedicated Korea QPS pools, Coupang parity, or bulk Parquet feeds?**
  - **Self-Serve Portal**: [https://api.kordatafeed.com](https://api.kordatafeed.com)
  - **Enterprise Email**: `data@kordatafeed.com`
  - **Direct Telegram**: [@shopee_naver_api](https://t.me/shopee_naver_api)
