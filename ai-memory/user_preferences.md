---
name: 用戶偏好與工作流設置
description: 語言、編碼風格、工作習慣、快捷方式設定
type: user
updated: 2026-04-05
expires: never
platform: claude-code
---

## 溝通偏好

### 語言
- 主用語言：**繁體中文對話**
- 代碼、變數、commit 訊息：**英文**
- HUD 標籤與系統提示：**繁體中文**

## 編碼規範

### Commit 風格
- 使用 **Conventional Commits**（`feat:`、`fix:`、`refactor:` 等）
- 描述 **why** 而不是 what
- 驗證：自動勾子檢查 conventional commit message

### 代碼格式化
- **Python**: ruff format + ruff check --fix
- **JavaScript/TypeScript**: prettier
- 勾子類型：**同步**（async: false）→ 確保提交前完成格式化
- 超時：20 秒

### 測試策略
- 修改後跑**最小範圍測試**（針對變動檔案）
- 整套測試僅在**重大變更**或明確要求時跑
- 失敗 2+ 次 → `/clear` 重新開始；compact 2+ 次 → `/clear` 重啟

## 開發工具

### MCP 伺服器（啟用中）
- `chrome-devtools-mcp` — 瀏覽器調試
- `context7` — 文檔快取
- `github` — GitHub 整合

**檢查清單**：定期檢查使用頻率，不用的禁用

### 快捷方式與技能
- `/git-commit` — 快速提交（已有 conventional commit 驗證）
- `/git-commit-push-pr` — 一鍵 commit → push → 開 PR
- 暫不啟用自訂鍵盤快捷鍵（Claude Code 無法綁定技能動作）

## 上下文管理

### 會話習慣
- 在 feature/fix 完成或任務切換時用 `/compact`
- 保留優先級：active plan > 決定 > 錯誤 > 改動 > 測試結果
- 失敗 2+ 次 → `/clear`；compact 2+ 次 → `/clear` 重啟

### Context 閾值監控
- 50% — 設置檢查點（輕量保存）
- 75% — 完整保存 + 建議開新對話
- 80%+ — 緊急保存，最小化回應

## 性能建議（已建議）

1. ✅ **勾子同步化** — 改成 `async: false`（確保品質）
2. 🔄 **Session wrap** — 本次配置（長期上下文記憶）
3. ⏳ **Context compact 習慣** — 已說明策略

## 平台配置

### Claude Code 設定
- Runtime: Node v24（全局指定）
- Shell: Git Bash（Windows）
- Model 優先級: haiku（默認），可切到 opus/sonnet
- Fast mode: 禁用（高品質優先）
