import type { Message } from '@/app/types';

/** One answer as plain text for the clipboard: its text, then the documents it drew on. */
export function answerAsText(message: Message): string {
  const sources = message.sources ?? [];
  if (sources.length === 0) return message.content;
  const names = [...new Set(sources.map((s) => s.filename))];
  return `${message.content}\n\nSources: ${names.join(', ')}`;
}

/** The whole chat as a Markdown file, with each answer's sources listed under it. */
export function chatAsMarkdown(messages: Message[], date: Date = new Date()): string {
  const parts = [`# MBA Copilot chat\n\n_Saved ${date.toLocaleString()}_`];
  for (const message of messages) {
    if (message.role === 'user') {
      parts.push(`## You\n\n${message.content}`);
      continue;
    }
    let block = `## Copilot\n\n${message.content}`;
    const sources = message.sources ?? [];
    if (sources.length > 0) {
      const lines = sources.map((s) => `- ${s.filename} (${Math.round(s.score * 100)}% relevance)`);
      block += `\n\n**Sources used**\n\n${lines.join('\n')}`;
    }
    parts.push(block);
  }
  return `${parts.join('\n\n---\n\n')}\n`;
}
