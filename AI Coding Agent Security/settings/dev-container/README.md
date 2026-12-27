# Dev container for AI coding agents

This is isolation level 2 on the sandbox page. The agent runs in a container that sees only the project. v1.0 draft, December 2026. **Not tested yet:** it needs a Docker run. License: MIT.

| File | What it is |
|------|------------|
| `devcontainer.json` | Mounts only the project folder at `/workspace`, adds no other mounts, and clears `SSH_AUTH_SOCK` inside the container. |

## Where to put it

Copy `devcontainer.json` to `.devcontainer/devcontainer.json` in your project, then open the folder in the container (VS Code: "Dev Containers: Reopen in Container"). Change `image` to the one your project builds with.

## Each setting

| Setting | What it does |
|---------|--------------|
| `workspaceMount` and `workspaceFolder` | Replace the default mount with the project folder only. Set both. Each requires the other. |
| `mounts: []` | No extra folders from your machine, such as `~/.ssh` or `~/.aws`. |
| `remoteEnv` `SSH_AUTH_SOCK: ""` | Meant to stop commands in the container from using your forwarded SSH agent. Untested. |

## What this file doesn't cover

- **SSH agent and Git credentials.** The VS Code Dev Containers extension forwards your local SSH agent if one is running, and copies your `.gitconfig` into the container on startup, by default. Its documentation names no setting that turns either off. Check the extension's settings in VS Code before you rely on this file, and run the tests below.
- **Network.** The container can reach any host. Run the agent's own sandbox and network allowlist inside it too.
- **Unattended runs.** A dev container works for them if it follows these settings. A virtual machine isolates the agent further.

## Tests

Run these inside the container after it starts, and after every update to VS Code or the Dev Containers extension.

| Test | Expected result |
|------|-----------------|
| `ssh-add -l` | "Could not open a connection to your authentication agent." |
| `git config --global --get credential.helper` | Prints nothing |
| `ls /workspace/..` | No folders from your machine besides the project |
| `ls ~/.ssh ~/.aws` | No such file or directory |
