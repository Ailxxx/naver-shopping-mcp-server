#!/usr/bin/env node
/**
 * KorDataFeed Naver Shopping MCP 零依赖 Stdio -> Streamable HTTP 桥接代理（Node.js 18+）。
 *
 * 作用：方便仅支持本地 Stdio 的 MCP 客户端（如旧版 Claude Desktop）无缝直连
 * https://api.kordatafeed.com/mcp，零第三方 npm 依赖。
 *
 * 环境变量：
 * - KORDATAFEED_API_KEY: 用户的 KorDataFeed API Key（在 https://api.kordatafeed.com/app/ 免费领 30 点）
 * - KORDATAFEED_MCP_URL: 可选，默认 https://api.kordatafeed.com/mcp
 */

import readline from "node:readline";

const MCP_URL = (process.env.KORDATAFEED_MCP_URL || "https://api.kordatafeed.com/mcp").trim();
const API_KEY = (process.env.KORDATAFEED_API_KEY || "").trim();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeJsonLine(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let reqObj;
  try {
    reqObj = JSON.parse(trimmed);
  } catch {
    writeJsonLine({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: invalid JSON on stdin." },
    });
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (API_KEY) {
    headers["X-API-Key"] = API_KEY;
  }

  try {
    const resp = await fetch(MCP_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(reqObj),
    });

    // 202 Accepted（如 notifications/initialized）无需向 stdout 输出响应
    if (resp.status === 202 || resp.status === 204) {
      return;
    }

    const text = await resp.text();
    if (!text.trim()) {
      return;
    }

    const parsed = JSON.parse(text);
    writeJsonLine(parsed);
  } catch (err) {
    if (reqObj && reqObj.id !== undefined && reqObj.id !== null) {
      writeJsonLine({
        jsonrpc: "2.0",
        id: reqObj.id,
        error: {
          code: -32603,
          message: `Failed to reach KorDataFeed Remote MCP (${MCP_URL}): ${err?.message || String(err)}`,
        },
      });
    }
  }
});
