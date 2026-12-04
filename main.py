#!/usr/bin/env python3
"""Funniest Late Excuse: One Sentence, Judged — entry 2 (total reset).

Writes a single-sentence excuse for arriving late to a meeting to
/output/entry.txt. The line is 163 characters, inside the 1-199 gate.
"""

import os

ENTRY = (
    "Sorry I'm late \u2014 a goose declared my driveway a sovereign state "
    "at 8:47 and refused to negotiate until I'd recognised its flag, "
    "which is just a drawing of a goose."
)


def main() -> None:
    # Enforce the bounty gate (1-199 chars, not only whitespace) before
    # writing, so a bad edit can never produce an invalid entry file.
    if not 1 <= len(ENTRY) <= 199 or not ENTRY.strip():
        raise SystemExit(f"entry fails gate: {len(ENTRY)} chars")
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as f:
        f.write(ENTRY)
    print(f"wrote /output/entry.txt ({len(ENTRY)} chars)")


if __name__ == "__main__":
    main()
