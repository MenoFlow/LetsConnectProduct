# Fullstack frontend conventions

- Keep desktop navigation collapse in WorkspaceShell and scope its CSS above the mobile breakpoint; all roles must share the interaction without hiding mobile navigation.
- Sort catalogue results through the pure productSort helper before shared pagination; preserve the repository cache and reset pagination when the sort changes.
- Scope workspace width overrides to workspace descendants; public pages and narrow account forms keep their own width constraints.
