---
name: Runtime overlay diagnostics
description: How to validate generic browser runtime errors in this Replit Vite workspace.
---

When the web workflow reports an unknown runtime error without a component stack, treat the first report as potentially stale. Restart the managed artifact workflow, then verify the app preview and refresh browser logs before changing unrelated components.

**Why:** The runtime overlay can preserve a generic error event from an earlier hot-reload/browser session even when the current bundle renders and the workflow is healthy.

**How to apply:** Check the fresh workflow run and fresh preview logs after each restart; only patch source code when the error reproduces in that fresh session.