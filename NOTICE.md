# Origin and scope

This SDK is an independently packaged extraction of selected memory-agent modules published by the owner of [AgentsToZ](https://github.com/intenet1001-commits/AgentsToZ-public). Its MIT license covers this distribution. Third-party products and the parent app keep their own license terms.

`PROVENANCE.json` records the v57 source commit and the SHA-256 hashes of the source and distributed files. Core recall, document handling, and output screening use the v57 source with Node ESM imports. The standalone prompt adapts that source for local files, canonical Git worktree resolution, conservative entry retention, and project-level instructions. The shared response and effort guidance uses the portions that work without the app host. Hermes, omher, and Telegram orchestration, app-side tester setup, and remote infrastructure are outside this package.

The filesystem SDK, CLI, tests, and packaging are maintained in this repository. The SDK store does not collect feedback. A caller who supplies feedback to the low-level recall function must verify it and bind it to the exact entry and body version. Positive feedback does not automatically promote entries.

The distribution excludes private repository history, project memories, raw conversations, runtime configuration, screenshots, and credentials.
