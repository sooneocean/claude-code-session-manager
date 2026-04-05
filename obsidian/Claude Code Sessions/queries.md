---
aliases: [Session Queries, CC Queries]
tags: [claude-code/sessions, dataview, queries]
---

# Claude Code 會話查詢

使用 Obsidian Dataview 快速查詢會話數據。

---

## 📊 所有會話（按時間倒序）

```dataview
TABLE created, topic, status FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(file.name, "claude-code_")
SORT created DESC
```

---

## 🔄 進行中的會話

```dataview
TABLE created, topic FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(file.name, "claude-code_") AND status = "active"
```

---

## ✅ 已完成的會話

```dataview
TABLE created, topic FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(file.name, "claude-code_") AND status = "completed"
```

---

## 🏷️ 按主題分類

### HUD 相關
```dataview
TABLE created, status FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(tags, "hud")
SORT created DESC
```

### 自動化相關
```dataview
TABLE created, status FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(tags, "automation")
SORT created DESC
```

### 配置相關
```dataview
TABLE created, status FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(tags, "config")
SORT created DESC
```

---

## 📈 統計數據

### 本周會話數
```dataview
TABLE count(rows) AS "會話數"
FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(file.name, "claude-code_") AND created > date(today) - dur(7 days)
```

### 按月統計
```dataview
TABLE dateformat(created, "yyyy-MM") AS "月份", count(rows) AS "數量"
FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(file.name, "claude-code_")
GROUP BY dateformat(created, "yyyy-MM")
SORT created DESC
```

---

## 🔗 相關記憶檔

```dataview
TABLE memory_files, updated FROM "2. Areas/Development/Claude Code Sessions"
WHERE contains(file.name, "claude-code_") AND memory_files
```

---

## 💡 搜索技巧

### 按會話名稱
- 在 Obsidian 搜索: `file:claude-code_`
- 例: `file:mossy-riding-goblet`

### 按標籤
- `#claude-code/sessions` - 所有會話
- `#hud` - HUD 相關
- `#automation` - 自動化相關

### 按日期範圍
使用 Dataview 的日期過濾:
```dataview
TABLE created, topic FROM "2. Areas/Development/Claude Code Sessions"
WHERE created >= date("2026-04-01") AND created <= date("2026-04-30")
SORT created DESC
```

---

## 🔄 更新習慣

每次會話結束時：
1. ✅ `/session-wrap` 自動記錄到 `.ai-memory/`
2. ✅ 會話檔案 `claude-code_{session_name}.md` 自動建立
3. ✅ Obsidian 索引自動更新
4. ✅ 查詢結果實時刷新

---

#claude-code/sessions #dataview #queries
