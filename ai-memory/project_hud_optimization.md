---
name: Claude HUD 優化與配置
description: HUD 設置、色彩方案、中文本地化完成
type: project
updated: 2026-04-05
expires: 2026-05-05
platform: claude-code
session_name: mossy-riding-goblet
session_link: "file:///C:/DEX_data/Claude Code DEV/2. Areas/Development/Claude Code Sessions/claude-code_mossy-riding-goblet.md"
tags: [claude-code/sessions, hud, automation]
obsidian_vault: "C:/DEX_data/Claude Code DEV"
---

## 完成項目

### HUD 設置流程
- ✅ `/claude-hud:setup` 完成，statusLine 已配置在 settings.json
- ✅ HUD 插件版本：0.0.12
- ✅ 運行時：Node.js (C:\Program Files\nodejs\node)

### 配置方案選擇：方案 2+3（視覺增強 + 深色沉著）

#### 啟用項目
- ✅ Tools activity (`showTools: true`)
- ✅ Agents status (`showAgents: true`)
- ✅ Todo progress (`showTodos: true`)
- ✅ Project name (`showProject: true`)
- ✅ Git status with ahead/behind (`gitStatus.showAheadBehind: true`)
- ✅ Config counts (`showConfigCounts: true`)
- ✅ Token breakdown (`showTokenBreakdown: true`)
- ✅ Usage limits with visual bar (`showUsage: true`, `usageBarEnabled: true`)
- ✅ Duration (`showDuration: true`)
- ✅ Session name (`showSessionName: true`)
- ✅ Output speed (`showSpeed: true`)
- ✅ Custom line: `🚀 工作中`

#### 色彩方案（深色沉著風格）
```
context: #4A9EFF      (冰藍)
usage: #4FFBDF        (翠青)
warning: #FFB347      (橙色)
model: #6A8FFF        (靛藍)
project: #FFD93D      (金黃)
git: #6BCB77          (清綠)
label: #999999        (沉灰)
```

#### 版面設置
- Layout: expanded（擴展）
- showSeparators: true（帶分隔符）
- Language: zh（中文繁體）

## 中文本地化完成

### 翻譯改進
- 源文件：`src/i18n/zh.ts`
- 編譯：已執行 `npm run build`
- 改動：
  - **「钩子」→「勾子」**（主要用户需求）
  - 整體繁體化：内存→內存、规则→規則 等（共 10+ 項）

### 已編譯至 dist/ 文件夾
下次重啟 Claude Code 生效

## 相關檔案
- 配置：`C:\Users\User\.claude\plugins\claude-hud\config.json`
- 設定：`C:\Users\User\.claude\settings.json` (statusLine 欄位)
- 源碼：`C:\Users\User\.claude\plugins\cache\claude-hud\claude-hud\0.0.12\src\`

## 後續維護建議
- HUD 更新時會自動使用最新版本（動態版本查詢）
- 如 HUD 停止運作，重新執行 `/claude-hud:setup` 驗證
