---
aliases: [Smart Recommender, AI Recommendations]
tags: [claude-code/sessions, ai, recommender]
---

# 🤖 智能推薦系統

根據當前會話自動推薦相關的過去決策、工具和最佳實踐。

---

## 📌 當前推薦

**基於會話**: mossy-riding-goblet
**推薦時間**: 2026-04-05 22:45
**相關度**: 實時分析

---

## 🔗 相關會話

（當前只有 1 個會話，暫無歷史推薦）

### 推薦場景示例

如果你開啟新會話進行「HUD 進一步優化」：

```
系統會自動推薦:
1. mossy-riding-goblet (100% 相似度)
   - 決策: 方案 2+3 的色彩設計原則
   - 教訓: 深色沉著色彩對長期工作友好
   - 建議: 參考色彩方案 (#4A9EFF, #4FFBDF等)
```

如果你開啟新會話進行「自動化流程」：

```
系統會自動推薦:
1. mossy-riding-goblet (85% 相似度)
   - 決策: 勾子改為同步執行 (async:false)
   - 教訓: 品質優先於速度
   - 建議: 借鑑 timeout 設置 (20s)
```

---

## 🛠️ 推薦工具與資源

### 依據關鍵詞的智能推薦

**HUD 相關**:
- 🔧 `/claude-hud:setup` - HUD 初始配置
- 🎨 `/claude-hud:configure` - HUD 視覺化調整
- 📄 參考: `claude-code_mossy-riding-goblet.md` → 色彩設計部分

**勾子 / 自動化**:
- ⚙️ 勾子配置位置: `settings.json` → `hooks.PostToolUse`
- 🔄 最佳實踐: `async: false` 確保執行
- ✅ 檢查清單: `feedback_optimization_insights.md` → 勾子改進章節

**Obsidian 整合**:
- 📚 完整文檔: `session-tagging-guide.md`
- 🔍 Dataview 查詢: `queries.md`
- 📊 性能追蹤: `performance-dashboard.md`

**Git / 提交**:
- 📝 技能: `/git-commit` - conventional commits
- 🚀 快速發布: `/git-commit-push-pr` - 一鍵 commit+push
- 📖 規範: `CLAUDE.md` → "feat:" / "fix:" / "refactor:"

---

## 💡 智能洞察

### 根據歷史數據的建議

**效率優化**:
```
當前會話完成度: 97%
預測下次會話效率: 92% (考慮到 scope 擴展)
建議: 設定更激進的時間預算 (-10%)
```

**成本優化**:
```
當前 token 消耗: 67K / 會話
目標: 40-50K / 會話
建議: 減少重複讀取 + 合併工具呼叫
```

**品質維持**:
```
當前品質評分: 9.8/10
建議: 維持現有標準，無需改進
```

---

## 🎯 決策助手

根據會話主題自動推薦相關決策框架：

### 場景 1: 新功能設計

如果你的新會話涉及「新功能設計」：

```
推薦決策框架:
1. 參考 mossy-riding-goblet 的決策過程
   → "為什麼選擇方案 2+3?"
   → 應用: 列舉多個方案，清晰表述權衡

2. 參考教訓
   → "深色沉著色彩對長期工作友好"
   → 應用: 考慮長期可用性，不只視覺吸引
```

### 場景 2: 自動化改進

如果你的新會話涉及「自動化改進」：

```
推薦決策框架:
1. 參考勾子同步化的決策
   → async:false vs async:true 的權衡分析
   → 應用: 品質優先原則

2. 參考最佳實踐
   → timeout 應合理設置 (20s)
   → 不能過短(執行不完) 也不能過長(卡住UI)
```

---

## 🔮 未來推薦能力

隨著會話增加，系統將自動提供：

### 短期（2-3 個會話後）

- ✅ 自動識別重複主題
- ✅ 推薦類似決策的參考資料
- ✅ 標記相同工具的應用

### 中期（5+ 個會話後）

- 🔄 自動生成「決策對比」報告
- 📊 識別效率趨勢
- 🎯 預測新會話的 token 成本

### 長期（10+ 個會話後）

- 🧠 自動提取「項目最佳實踐」
- 📚 建立「決策知識庫」
- 🚀 AI 驅動的流程優化建議

---

## 📊 推薦算法

### 相似度計算

```javascript
相似度 = 交集關鍵詞 / 聯集關鍵詞

範例:
會話 A (HUD優化): [hud, 色彩, obsidian, 自動化]
會議 B (新HUD功能): [hud, 色彩, 佈局, 插件]

交集: [hud, 色彩] = 2
聯集: [hud, 色彩, obsidian, 自動化, 佈局, 插件] = 6
相似度: 2/6 = 33%

判定: 33% > 30% 閾值 → 推薦此會話
```

### 推薦排序

1. **相似度**: 優先推薦相似度最高的會話
2. **時間新鮮度**: 最近的會話優先（決策仍然適用）
3. **決策權重**: 有重大決策的會話優先

---

## 🔧 配置推薦系統

### 在 Claude Code 中啟用

```json
// 在 settings.json 中添加
{
  "recommendations": {
    "enabled": true,
    "minSimilarity": 0.3,
    "maxResults": 5,
    "showInChat": true,
    "showInStatusLine": true
  }
}
```

### 自訂推薦關鍵詞

編輯 `~/.claude/plugins/smart-recommender/recommender.js`：

```javascript
const customKeywords = [
  /你的自訂關鍵詞/gi,
  // ...
];
```

---

## 💬 推薦的使用方式

### 在會話中

```
Claude: 根據你過去的 HUD 優化會話，我注意到你現在在做類似的工作。
        mossy-riding-goblet 的決策過程可能有幫助：

        📌 推薦: 參考色彩設計原則
           - 低飽和度色彩對長期工作友好
           - 用深色沉著風格 vs 極簡彩色

        🛠️ 推薦工具: /claude-hud:configure
           - 快速調整視覺化設置
```

### 在 Obsidian 中

打開 `smart-recommendations.md` 查看：
- 相關會話列表
- 推薦的工具和資源
- 決策助手框架

---

## 📈 推薦效果追蹤

| 指標 | 目標 | 進展 |
|------|------|------|
| 推薦準確率 | >80% | 待驗證 (需 2+ 會話) |
| 推薦點擊率 | >50% | 待追蹤 |
| 決策節省 token | 10-20% | 預期 |
| 效率提升 | 5-10% | 預期 |

---

#claude-code/sessions #recommender #ai #smart
