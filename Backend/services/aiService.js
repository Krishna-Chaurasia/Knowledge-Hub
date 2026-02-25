/**
 * AI Service abstraction layer.
 * 
 * This module is intentionally written so that a real OpenAI (or similar)
 * integration can be plugged in later. For now, it provides deterministic,
 * offline-friendly mock implementations that follow the same interface.
 */

// Placeholder: if you want to integrate OpenAI, you can require the SDK here.
// const OpenAI = require('openai');
// const openai = process.env.OPENAI_API_KEY
//   ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
//   : null;

const stripHtml = (html) => {
  if (!html) return '';
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
};

const improveWriting = async ({ title, content }) => {
  const plain = stripHtml(content);

  // Mock "improvement": trim, fix spacing, ensure first letter capitalization.
  const improvedContent =
    plain.length > 0
      ? plain.charAt(0).toUpperCase() + plain.slice(1).replace(/\s+/g, ' ')
      : '';

  let improvedTitle = title || 'Improved Article Title';
  if (improvedTitle && improvedTitle.length > 0) {
    improvedTitle =
      improvedTitle.charAt(0).toUpperCase() + improvedTitle.slice(1).trim();
  }

  return {
    improvedContent,
    improvedTitle
  };
};

const generateSummary = async ({ content, maxSentences = 3 }) => {
  const plain = stripHtml(content);
  if (!plain) return '';

  // Simple heuristic summary: take first N sentences or first ~300 chars.
  const sentences = plain.split(/(?<=[.!?])\s+/).filter(Boolean);
  const summarySentences = sentences.slice(0, maxSentences);
  let summary = summarySentences.join(' ');

  if (!summary || summary.length < 40) {
    summary = plain.slice(0, 280);
    if (plain.length > 280) summary += '...';
  }

  return summary;
};

const suggestTags = async ({ content }) => {
  const plain = stripHtml(content).toLowerCase();
  const tags = new Set();

  const tagMap = [
    { keyword: 'react', tag: 'React' },
    { keyword: 'javascript', tag: 'JavaScript' },
    { keyword: 'node', tag: 'Node.js' },
    { keyword: 'express', tag: 'Express' },
    { keyword: 'mysql', tag: 'MySQL' },
    { keyword: 'database', tag: 'Database' },
    { keyword: 'backend', tag: 'Backend' },
    { keyword: 'frontend', tag: 'Frontend' },
    { keyword: 'api', tag: 'API' },
    { keyword: 'docker', tag: 'Docker' },
    { keyword: 'kubernetes', tag: 'Kubernetes' },
    { keyword: 'devops', tag: 'DevOps' },
    { keyword: 'ai', tag: 'AI' },
    { keyword: 'machine learning', tag: 'Machine Learning' },
    { keyword: 'ml', tag: 'ML' }
  ];

  tagMap.forEach(({ keyword, tag }) => {
    if (plain.includes(keyword)) {
      tags.add(tag);
    }
  });

  if (tags.size === 0 && plain.length > 0) {
    tags.add('General');
  }

  return Array.from(tags);
};

module.exports = {
  improveWriting,
  generateSummary,
  suggestTags
};

