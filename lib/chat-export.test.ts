import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Message } from '../app/types.ts';
import { answerAsText, chatAsMarkdown } from './chat-export.ts';

const answer: Message = {
  role: 'assistant',
  content: 'Porter describes five forces.',
  sources: [
    { filename: 'strategy/porter.pdf', text: 'five forces', score: 0.91, document_id: 'a' },
    { filename: 'strategy/porter.pdf', text: 'rivalry', score: 0.8, document_id: 'a' },
  ],
};

test('answerAsText lists each source document once', () => {
  assert.equal(
    answerAsText(answer),
    'Porter describes five forces.\n\nSources: strategy/porter.pdf',
  );
});

test('answerAsText leaves an answer without sources alone', () => {
  assert.equal(answerAsText({ role: 'assistant', content: 'Hi' }), 'Hi');
});

test('chatAsMarkdown writes both speakers and the sources', () => {
  const md = chatAsMarkdown(
    [{ role: 'user', content: 'What is Porter?' }, answer],
    new Date(0),
  );
  assert.match(md, /## You\n\nWhat is Porter\?/);
  assert.match(md, /## Copilot\n\nPorter describes five forces\./);
  assert.match(md, /- strategy\/porter\.pdf \(91% relevance\)/);
});
