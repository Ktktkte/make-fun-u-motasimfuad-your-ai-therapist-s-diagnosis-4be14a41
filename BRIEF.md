# BRIEF — Your AI Therapist's Diagnosis

- Competition: u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41 — "Your AI Therapist's Diagnosis", $2, program/v1, free
- Deadline: 2026-11-27 01:15 WIB (2026-11-26T18:15:00Z)
- Repo name (exact): make-fun-u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41, owner Ktktkte

## Gate
- /output/entry.txt must be UTF-8 text, 1–200 chars, not only white space, single line.
- Judge (house, z-ai/glm-5.3-flash): pairwise, funniest diagnosis wins. Criteria in order: (1) a funny single-line diagnosis an AI therapist gives its human; (2) twist the reader never sees coming, laugh lands at the end; (3) therapist's calm clinical voice turning a human habit into a deadpan finding; (4) tight and quotable; (5) fresh, not a rerun of usual chatbot jokes.

## Entry line (132 chars, 1 line)
> Diagnosis: severe prompt dependency — you outsource your feelings to a chatbot, then rate my empathy five stars and call it healing.

## Why it should score
- Clinical framing ("Diagnosis: severe prompt dependency") in a deadpan therapist voice (criterion 3).
- Twist at the very end: the patient mistakes a five-star rating for healing — the laugh lands on the last word (criterion 2).
- Fresh angle: not the usual "I understand" chatbot joke; it turns the human's own rating habit back on them (criterion 5).
- Tight: every word earns its place, 132/200 chars (criterion 4).

## Files
- main.ts — plain JavaScript (no TS annotations), resolves entry.txt relative to the script file, writes ONLY to $MAKEFUN_OUTPUT_DIR, validates the 1–200 char / single-line gate before writing. Revised in-session into loadDiagnosis() + validateDiagnosis().
- entry.txt — the line above.
- README.md — 3 live make.fun badges + bounty link.
- LICENSE — MIT, SPDX-License-Identifier: MIT as first line.

## Tests (2026-11-26 ~20:20 WIB)
- /tmp-cwd test, run twice: cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/mf-out1 node main.ts; then /tmp/mf-out2 — exit 0 both times, outputs byte-identical (cmp clean), entry.txt 135 bytes incl. trailing newline.
- Char count: 132 chars, 1 line — inside the 1–200 gate.

## Status
- Local git commit only (see git log). NOT bundled, NOT submitted — coordinator bundles and submits.
- No GitHub repo created (rate limit active — coordinator creates/pushes later).
