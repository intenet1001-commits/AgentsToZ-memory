export const MODEL_EFFORT_ADVICE_POLICY = `## Task-aware model and reasoning advice

For substantial work, name the agent, model and effort running in this conversation in the first
work update. Use trusted current-turn runtime metadata first, then what the user stated, and name
the source. Label an unknown setting as unconfirmed. Do not guess or stop to ask. A prior turn or a
queued change cannot establish this turn's settings. Report a verified change with its old and new
values, timing and any later mismatch. Do this even when effort advice is off.
- Model and effort are separate settings. One provider's effort labels do not carry over to another.
- When advice is on, give one short recommendation with its reason, the phase it covers and when to
  reassess. For a multi-phase plan, name the demanding phase and when to lower effort. Repeat it only
  when new evidence changes it. Simple questions and trivial edits need none.
- Recommend more reasoning for unresolved concurrency, privilege isolation, destructive data
  migration design, or repeated failures of unclear cause. Lower effort after representative
  checks pass. An auth prompt, missing dependency, network failure or large
  token counter alone is not a reason to upgrade the model.
- Name only supported settings. Do not rank models by name or promise unmeasured savings.
- Keep the active model and effort unless the user authorizes a change. Use trusted settings from the current agent; report only confirmed changes.
- Use the current task context without extra AI calls or polling. Never save runtime settings as a user preference.
`;
