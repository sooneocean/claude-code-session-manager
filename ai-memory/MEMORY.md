# 記憶索引

## 會話標籤化系統

**當前會話**: `mossy-riding-goblet`
**Obsidian Vault**: `C:/DEX_data/Claude Code DEV`
**會話目錄**: `2. Areas/Development/Claude Code Sessions/`

---

## Project
- [Claude HUD 優化與配置](project_hud_optimization.md) — 方案 2+3 配置完成，中文本地化到位
  - 會話: `mossy-riding-goblet`
  - 標籤: `#claude-code/sessions`, `#hud`, `#automation`

## Feedback
- [優化洞察與工作流改進](feedback_optimization_insights.md) — HUD 決策過程、勾子同步化、編譯經驗
  - 會話: `mossy-riding-goblet`
  - 標籤: `#claude-code/sessions`, `#hud`

## User
- [用戶偏好與工作流設置](user_preferences.md) — 繁體中文偏好、conventional commits、async 勾子改進
  - 會話: `mossy-riding-goblet`
  - 標籤: `#claude-code/sessions`, `#automation`

---

## Obsidian 整合

### 會話檔案
- **主索引**: `2. Areas/Development/Claude Code Sessions/_index.md`
- **當前會話**: `2. Areas/Development/Claude Code Sessions/claude-code_mossy-riding-goblet.md`
- **查詢模板**: `2. Areas/Development/Claude Code Sessions/queries.md`

### 快速查詢
```
在 Obsidian 中搜索:
- 按會話: file:mossy-riding-goblet
- 按標籤: #claude-code/sessions
- 所有會話: file:claude-code_
```

### Dataview 查詢
- 所有會話（按時間倒序）
- 進行中的會話
- 已完成的會話
- 按主題分類（HUD、自動化、配置）
- 統計數據（本周、按月）

---

**更新時間**: 2026-04-05
**平台**: Claude Code
**記憶路徑**: `~/.claude/.ai-memory/`
**Obsidian 路徑**: `C:/DEX_data/Claude Code DEV/2. Areas/Development/Claude Code Sessions/`

### 快速恢復清單
1. ✅ 驗證 HUD 正常顯示（statusLine in settings.json）
2. ✅ 檢查代碼格式化是否同步執行
3. ✅ 確認 session wrap 自動載入（本索引和記憶檔）
4. ✅ Obsidian 中打開會話索引查看全局視圖
5. ✅ 系統升級（4 個高級功能）已設計完成
6. 下次會話開始時，自動加載會話標籤和記憶

---

## 🚀 系統升級（新增）

### 已完成的升級

1. **🤖 AI 自動總結** — 會話結束時自動生成中文摘要
   - 位置: `~/.claude/plugins/session-auto-summary/auto-summary.js`
   - 功能: 完成項目、關鍵決策、習得教訓

2. **🕸️ 跨會話知識圖譜** — 視覺化會話依賴和知識流動
   - 位置: Obsidian `knowledge-graph.md`
   - 功能: Mermaid 圖表、知識維度分類

3. **📊 性能追蹤儀表板** — token 消耗、時間效率、完成度
   - 位置: Obsidian `performance-dashboard.md`
   - 功能: KPI 追蹤、優化建議、Dataview 查詢

4. **🤖 智能推薦系統** — 自動推薦相關決策和工具
   - 位置: `~/.claude/plugins/smart-recommender/recommender.js`
   - 功能: 相似度計算、決策助手、工具推薦

### 升級使用指南

- Obsidian 中查看: `UPGRADES.md` (完整說明)
- 啟用 AI 總結: 在 settings.json 配置 PostSessionEnd hook
- 查看知識圖譜: Obsidian → `knowledge-graph.md`
- 監控性能: Obsidian → `performance-dashboard.md`
- 智能推薦: Obsidian → `smart-recommendations.md`
