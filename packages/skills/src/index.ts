// vim:set expandtab shiftwidth=4 filetype=typescript:
// SPDX-License-Identifier: GPL-3.0-only

//
//
// ~xxdorothy/dorothy.git
// ::: :/packages/skills/src/index.ts
//
//

//
// @dorothy/skills: the repository's own agent skills
//

import { dirname, join } from "node:path";

// coordinating-agents' scripts, from the published skill this repository
// declares; the Pi steward sends through them.
const SCRIPTS = join(
    dirname(
        Bun.resolveSync(
            "@chewygumxx/skill-coordinating-agents/package.json",
            import.meta.dir,
        ),
    ),
    "scripts",
);

// Its labelled sender, under its pane lock and guards.
export const sendPrompt = join(SCRIPTS, "send-prompt.sh");
// Its interrupt: one Escape, under the same pane lock and guards.
export const sendInterrupt = join(SCRIPTS, "send-interrupt.sh");
