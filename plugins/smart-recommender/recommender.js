#!/usr/bin/env node

/**
 * Smart Session Recommender
 * 根據當前會話內容推薦相關的過去會話
 */

const fs = require('fs');
const path = require('path');

/**
 * 關鍵詞提取（簡單版本）
 */
function extractKeywords(content) {
  const keywords = new Set();

  // 技術關鍵詞
  const techPatterns = [
    /claude-hud|hud/gi,
    /hook|勾子|自動化|automation/gi,
    /obsidian|vault/gi,
    /git|commit/gi,
    /token|context|token消耗|上下文/gi,
    /format|格式化/gi,
    /async|async|同步/gi,
  ];

  techPatterns.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      matches.forEach(m => keywords.add(m.toLowerCase()));
    }
  });

  return Array.from(keywords);
}

/**
 * 計算會話相似度
 */
function calculateSimilarity(current, past) {
  const currentKeywords = extractKeywords(current.content);
  const pastKeywords = extractKeywords(past.content);

  if (currentKeywords.length === 0 || pastKeywords.length === 0) {
    return 0;
  }

  const intersection = currentKeywords.filter(k =>
    pastKeywords.some(p => p.includes(k) || k.includes(p))
  );

  const union = new Set([...currentKeywords, ...pastKeywords]).size;

  return intersection.length / union;
}

/**
 * 推薦相關決策
 */
function recommendDecisions(currentTopic, pastSessions) {
  const recommendations = [];

  for (const session of pastSessions) {
    const similarity = calculateSimilarity(
      { content: currentTopic },
      { content: session.topic }
    );

    if (similarity > 0.3) {
      recommendations.push({
        session: session.name,
        topic: session.topic,
        similarity: Math.round(similarity * 100),
        decisions: session.decisions || [],
        lessons: session.lessons || [],
      });
    }
  }

  return recommendations.sort((a, b) => b.similarity - a.similarity);
}

/**
 * 生成推薦卡片
 */
function generateRecommendationCard(recommendation) {
  return `
### 推薦: ${recommendation.session}
**相似度**: ${recommendation.similarity}% 🎯

**會話主題**: ${recommendation.topic}

**關鍵決策**:
${recommendation.decisions.map(d => `- ${d}`).join('\n')}

**習得教訓**:
${recommendation.lessons.map(l => `- ${l}`).join('\n')}

**建議**: 參考此會話的決策過程來解決當前問題

---
`;
}

/**
 * 推薦工具和資源
 */
function recommendTools(keywords) {
  const toolMap = {
    'hud': [
      '🔧 /claude-hud:setup - HUD 初始配置',
      '🎨 /claude-hud:configure - HUD 視覺化調整',
    ],
    'hook': [
      '⚙️ Hook 配置在 settings.json → PostToolUse',
      '🔄 勾子最佳實踐: async:false 確保執行',
    ],
    'obsidian': [
      '📚 Obsidian 整合文檔在 session-tagging-guide.md',
      '🔍 用 Dataview 查詢會話',
    ],
    'git': [
      '📝 /git-commit - conventional commits',
      '🚀 /git-commit-push-pr - 一鍵發布',
    ],
    'automation': [
      '🤖 /session-wrap - 自動記憶保存',
      '⏱️ 自動化清單在 CLAUDE.md',
    ],
  };

  const tools = [];
  for (const [keyword, items] of Object.entries(toolMap)) {
    if (keywords.some(k => k.includes(keyword))) {
      tools.push(...items);
    }
  }

  return tools;
}

/**
 * 生成完整推薦報告
 */
async function generateRecommendations(currentContext) {
  // 這裡應該讀取過去的會話檔案
  // 目前只有 mossy-riding-goblet，後續會擴展

  const recommendations = {
    relatedSessions: [],
    keyInsights: [],
    suggestedTools: [],
    generateTime: new Date().toISOString(),
  };

  // 提取關鍵詞
  const keywords = extractKeywords(currentContext);

  // 推薦工具
  recommendations.suggestedTools = recommendTools(keywords);

  // 推薦相關決策（待實現）
  recommendations.keyInsights = [
    '💡 考慮使用 async:false 確保勾子同步執行',
    '🎨 深色沉著色彩方案對長時間工作友好',
    '📊 記憶系統應在會話結束時執行 /session-wrap',
  ];

  return recommendations;
}

module.exports = {
  extractKeywords,
  calculateSimilarity,
  recommendDecisions,
  generateRecommendationCard,
  recommendTools,
  generateRecommendations,
};
