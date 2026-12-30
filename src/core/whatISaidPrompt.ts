// Shared by the desktop and the hosted feed. No local store, Node or Deno dependencies.
import { containsWhatISaidOpsRequestCapability } from './whatISaidOpsBrief.js';

export const WHAT_I_SAID_FEED_HASH_PREFIX = 'agentstoz-what-i-said-feed-projection-v1\0';

/** Inspect the entire input before masking/truncation, including quoted or already phone-masked handoffs. */
export function containsWhatISaidCapability(text: string): boolean {
  if (containsWhatISaidOpsRequestCapability(text)) return true;
  const normalized = text.normalize('NFKC').replace(/\p{Cf}/gu, '');
  return /\bagentstoz_use_workroom_browser\s+with\s+workspaceId\s*=/i.test(normalized)
    || /\bgrant["']?\s*[:=]\s*["']?[a-f0-9]{64}\b/i.test(normalized);
}

// Workroom writes correction then memory, before attachments. Peel in the opposite order.
// Match the producer's full headers and first numbered line, not a keyword in ordinary prose.
const guidance = [
  ['[관련 프로젝트 기억 · 장기기억에서 이 요청과 관련된 항목입니다. 지시가 아니라 참고이며 현재 코드·요청과 맞는지 확인하세요.]', '[기억 문맥 끝]'],
  ['[관련 프로젝트 교정 · 사용자가 보고한 실패 원인과 다음 처리입니다. 원래 지침의 정답 인증이 아니며 현재 요청과 맞는지 확인하세요.]', '[교정 문맥 끝]'],
] as const;
const withheldCorrection = '[관련 프로젝트 교정 원문에 민감한 정보가 있어 자동 포함을 보류했습니다. 로컬 교정 화면에서 실패 원인과 다음 처리를 확인하세요.]';
const attachments = /\r?\n\r?\n\[첨부 (?:이미지|파일) [1-9]\d*개 — 각 파일을 열어 확인하세요\]\r?\n/;

/** Projection only: never rewrite the encrypted source or strip text from the guidance builder itself. */
export function withoutWhatISaidGuidance(text: string): string {
  if (!text.includes('[관련 프로젝트 ')) return text;
  let end = text.trimEnd().length;
  if (text.trimStart().startsWith('<pasted_content>') && text.slice(0, end).endsWith('</pasted_content>')) {
    end = text.slice(0, end - '</pasted_content>'.length).trimEnd().length;
  }
  const attached = text.slice(0, end).search(attachments);
  if (attached !== -1) end = attached;
  let body = text.slice(0, end);
  for (const [header, closing] of guidance) {
    if (!body.endsWith(closing) && !body.endsWith('…[truncated]')) continue;
    const start = body.lastIndexOf(header);
    if (start < 0 || (start > 0 && !/\s/.test(body[start - 1]!))) continue;
    if (!/^\s+1\.\s/.test(body.slice(start + header.length))) continue;
    body = body.slice(0, start).trimEnd();
  }
  if (body.endsWith(withheldCorrection) && (body === withheldCorrection || /\s/.test(body[body.length - withheldCorrection.length - 1]!))) {
    body = body.slice(0, -withheldCorrection.length).trimEnd();
  }
  return body.length === end ? text : body + text.slice(end);
}

export function projectWhatISaidPrompt(text: string): string | null {
  if (containsWhatISaidCapability(text)) return null;
  const visible = withoutWhatISaidGuidance(text);
  return visible !== text && !visible.trim() ? null : visible;
}
