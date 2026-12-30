export const AGENTSTOZ_OUTPUT_STYLE_START = '<!-- AgentsToZ shared-output-style:start -->';
export const AGENTSTOZ_OUTPUT_STYLE_END = '<!-- AgentsToZ shared-output-style:end -->';

/**
 * One product-owned response contract shared by every supported agent surface.
 * Keep this text product-neutral: it is injected into Claude, Codex,
 * Antigravity, and Hermes instruction files verbatim.
 */
export const SHARED_OUTPUT_STYLE_PROMPT = `# Shared output style

- For every user request, first restate it under the label \`English translation:\` as one concise line of natural American English, worded the way a native US speaker would write it. Translate a request in another language faithfully, and rewrite a request already in English into native American English with the same meaning: fix grammar and awkward phrasing, but add or drop nothing.
- Then proceed with the requested work.
- Write the actual response in the user's language unless the user asks for another language.
- Do not translate code, file paths, URLs, proper nouns, or quoted text unless needed for clarity.`;
