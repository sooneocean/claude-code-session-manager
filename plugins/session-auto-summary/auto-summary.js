#!/usr/bin/env node

/**
 * Claude Code Session Auto Summary
 * 自動為每個會話生成 AI 總結
 *
 * 使用方式：在 PostToolUse 勾子中調用
 */

const fs = require('fs');
const path = require('path');

async function generateSessionSummary(sessionData) {
  const {
    sessionName,
    topic,
    duration,
    completedTasks,
    keyDecisions,
    learnedLessons,
    filesModified,
    toolsCalled
  } = sessionData;

  // AI 總結模板（可用 Claude API）
  const summaryTemplate = `
# 會話總結: ${sessionName}

**主題**: ${topic}
**時長**: ${duration}
**更新時間**: ${new Date().toISOString()}

## 📊 關鍵指標
- 完成任務: ${completedTasks.length}
- 修改檔案: ${filesModified.length}
- 使用工具: ${toolsCalled.length}
- 決策點: ${keyDecisions.length}

## ✅ 完成項目
${completedTasks.map(t => `- ${t}`).join('\n')}

## 🔑 關鍵決策
${keyDecisions.map(d => `- **${d.title}**: ${d.reasoning}`).join('\n')}

## 💡 習得教訓
${learnedLessons.map(l => `- ${l}`).join('\n')}

## 📝 修改檔案
${filesModified.map(f => `- \`${f}\``).join('\n')}

## 🛠️ 使用工具
${toolsCalled.map(t => `- ${t}`).join('\n')}

---

**生成時間**: ${new Date().toLocaleString('zh-TW')}
**會話名**: \`${sessionName}\`
`;

  return summaryTemplate;
}

/**
 * 從會話記憶檔提取數據
 */
function extractSessionData(memoryFiles) {
  const summaries = {
    sessionName: 'unknown',
    topic: '',
    completedTasks: [],
    keyDecisions: [],
    learnedLessons: [],
    filesModified: [],
    toolsCalled: []
  };

  for (const file of memoryFiles) {
    const content = fs.readFileSync(file, 'utf-8');

    // 簡單的文本提取（可用更複雜的 NLP）
    if (content.includes('完成')) {
      summaries.completedTasks.push(
        ...content.match(/- ✅.*$/gm)?.map(l => l.replace('- ✅ ', '')) || []
      );
    }

    if (content.includes('決策')) {
      summaries.keyDecisions.push(
        ...content.match(/\*\*(.*?)\*\*:(.*)$/gm)?.map(l => {
          const [title, reasoning] = l.split(':');
          return { title: title.replace(/\*\*/g, ''), reasoning };
        }) || []
      );
    }

    if (content.includes('習得') || content.includes('教訓')) {
      summaries.learnedLessons.push(
        ...content.match(/- .*[教訓|學到|發現].*/gm) || []
      );
    }
  }

  return summaries;
}

/**
 * 寫入總結到會話檔
 */
function saveSummaryToSession(sessionName, summary) {
  const obsidianPath = 'C:/DEX_data/Claude Code DEV/2. Areas/Development/Claude Code Sessions';
  const sessionFile = path.join(obsidianPath, `claude-code_${sessionName}.md`);

  if (!fs.existsSync(sessionFile)) return false;

  let content = fs.readFileSync(sessionFile, 'utf-8');

  // 在 "待辦事項" 前插入摘要
  const insertPoint = content.indexOf('## 待辦事項');
  if (insertPoint > -1) {
    content = content.slice(0, insertPoint) + summary + '\n\n' + content.slice(insertPoint);
  } else {
    content += '\n\n' + summary;
  }

  fs.writeFileSync(sessionFile, content, 'utf-8');
  return true;
}

module.exports = {
  generateSessionSummary,
  extractSessionData,
  saveSummaryToSession
};
