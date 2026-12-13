/**
 * Converts TipTap HTML that contains literal Markdown syntax (e.g. from pasting
 * Markdown into the editor) OR raw Markdown strings into clean, styled HTML.
 * Already-formatted HTML tags (<h2>, <strong>, <ul>, <table>, <img>, <pre>) are preserved.
 */

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function decodeBasicEntities(str) {
  return str
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

function formatInlineMarkdown(text) {
  if (!text) return '';
  // Protect existing HTML tags and inline <code>...</code> from inline replacements
  const tokens = [];
  const protect = (html) => {
    const key = `\u0000TOK${tokens.length}\u0000`;
    tokens.push(html);
    return key;
  };

  let s = text.replace(/<code\b[^>]*>[\s\S]*?<\/code>|<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>/gi, (m) =>
    protect(m)
  );

  // Inline code: `code`
  s = s.replace(/`([^`]+)`/g, (_, code) => protect(`<code>${code}</code>`));

  // Images: ![alt](url)
  s = s.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g, (_, alt, url) =>
    protect(`<img src="${url}" alt="${alt}" />`)
  );

  // Links: [label](url)
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g, (_, label, url) =>
    protect(`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`)
  );

  // Bold: **text** or __text__
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');

  // Strikethrough: ~~text~~
  s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  // Italic: *text* or _text_
  s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  s = s.replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>');

  // Restore protected tokens
  return s.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || '');
}

export function normalizeBlogHtml(input) {
  if (!input || typeof input !== 'string') return '';

  // Step 1: Extract TipTap <p>...</p> blocks or raw lines into logical blocks
  // If input has no HTML block tags at all, wrap lines cleanly first
  const hasHtmlBlocks = /<(p|h[1-6]|ul|ol|li|pre|blockquote|hr|table|div|img)\b/i.test(input);
  let normalized = input;

  if (!hasHtmlBlocks) {
    normalized = input
      .split(/\r?\n/)
      .map((line) => (line.trim() === '' ? '' : `<p>${escapeHtml(line)}</p>`))
      .join('\n');
  }

  // Step 2: Tokenize existing <pre>, <table>, <ul>, <ol> so we don't mangle them,
  // while converting <p>...</p> blocks that contain Markdown syntax.
  const blockRegex = /(<pre[\s\S]*?<\/pre>|<table[\s\S]*?<\/table>|<ul[\s\S]*?<\/ul>|<ol[\s\S]*?<\/ol>|<p\b[^>]*>[\s\S]*?<\/p>|<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>|<blockquote\b[^>]*>[\s\S]*?<\/blockquote>|<hr\s*\/?>|<img\b[^>]*\/?>)/gi;

  const rawBlocks = normalized.match(blockRegex);
  if (!rawBlocks) {
    return formatInlineMarkdown(normalized);
  }

  const out = [];
  let i = 0;

  while (i < rawBlocks.length) {
    const block = rawBlocks[i];

    // Only inspect <p>...</p> for block-level Markdown
    const pMatch = block.match(/^<p\b[^>]*>([\s\S]*?)<\/p>$/i);
    if (!pMatch) {
      // Still format inline markdown inside headings/blockquotes
      out.push(formatInlineMarkdown(block));
      i++;
      continue;
    }

    const innerHtml = pMatch[1].trim();
    const innerPlain = decodeBasicEntities(innerHtml.replace(/<br\s*\/?>/gi, '\n')).trim();

    // Horizontal rule: --- or *** or ___
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(innerPlain)) {
      out.push('<hr />');
      i++;
      continue;
    }

    // Fenced code block inside <p>```lang ... ```</p> or spanning multiple <p>
    if (innerPlain.startsWith('```')) {
      const lines = [innerPlain.replace(/^```[^\n]*\n?/, '')];
      if (innerPlain.endsWith('```') && innerPlain.length > 3) {
        lines[0] = lines[0].replace(/```$/, '');
      } else {
        i++;
        while (i < rawBlocks.length) {
          const nextP = rawBlocks[i].match(/^<p\b[^>]*>([\s\S]*?)<\/p>$/i);
          if (!nextP) break;
          const nextPlain = decodeBasicEntities(nextP[1].replace(/<br\s*\/?>/gi, '\n'));
          if (nextPlain.trim().endsWith('```')) {
            lines.push(nextPlain.replace(/```\s*$/, ''));
            i++;
            break;
          }
          lines.push(nextPlain);
          i++;
        }
        out.push(`<pre><code>${escapeHtml(lines.join('\n').trim())}</code></pre>`);
        continue;
      }
      out.push(`<pre><code>${escapeHtml(lines.join('\n').trim())}</code></pre>`);
      i++;
      continue;
    }

    // Headings: # , ## , ### , ####
    const hMatch = innerHtml.match(/^(#{1,4})\s+([\s\S]+)$/);
    if (hMatch) {
      const level = Math.min(4, hMatch[1].length);
      out.push(`<h${level}>${formatInlineMarkdown(hMatch[2].trim())}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote: > text
    if (/^(&gt;|>)\s+/.test(innerHtml)) {
      const quoteText = innerHtml.replace(/^(&gt;|>)\s+/, '');
      out.push(`<blockquote><p>${formatInlineMarkdown(quoteText)}</p></blockquote>`);
      i++;
      continue;
    }

    // Unordered list: consecutive <p>- item</p> or <p>* item</p>
    if (/^[-*•]\s+/.test(innerHtml)) {
      const items = [];
      while (i < rawBlocks.length) {
        const cur = rawBlocks[i].match(/^<p\b[^>]*>([\s\S]*?)<\/p>$/i);
        if (!cur) break;
        const txt = cur[1].trim();
        if (!/^[-*•]\s+/.test(txt)) break;
        items.push(`<li>${formatInlineMarkdown(txt.replace(/^[-*•]\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list: consecutive <p>1. item</p>
    if (/^\d+\.\s+/.test(innerHtml)) {
      const items = [];
      while (i < rawBlocks.length) {
        const cur = rawBlocks[i].match(/^<p\b[^>]*>([\s\S]*?)<\/p>$/i);
        if (!cur) break;
        const txt = cur[1].trim();
        if (!/^\d+\.\s+/.test(txt)) break;
        items.push(`<li>${formatInlineMarkdown(txt.replace(/^\d+\.\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Regular paragraph with inline markdown
    out.push(`<p>${formatInlineMarkdown(innerHtml)}</p>`);
    i++;
  }

  return out.join('\n');
}
