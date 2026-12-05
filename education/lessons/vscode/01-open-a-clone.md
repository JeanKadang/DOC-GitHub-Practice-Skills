# Open a clone in VS Code

**10 min · Outcome** — open your practice repository as a folder and prove that
you are editing the right local copy.

| Place | What to look for |
| --- | --- |
| **GitHub → Code** | HTTPS clone URL for your practice repo |
| **Command Palette** | Commands such as `Git: Clone` |
| **Explorer** | The repository root and its files |
| **Status Bar** | Current branch in the lower-left |
| **Source Control** | Changed files and the next commit |

## Try it

1. Copy your practice repo's HTTPS clone URL from **Code**.
2. Open the **Command Palette** with `Ctrl+Shift+P` on Windows/Linux or
   `Cmd+Shift+P` on macOS. Run **Git: Clone** and paste the URL. Select a parent
   folder you can write to, then open the cloned repository when prompted.
3. Check that the Explorer shows `README.md` and `index.html`, and the branch
   shown in the Status Bar matches GitHub's default branch. Open Source Control.
   A fresh clone should have no changes.
4. Open `index.html` from the cloned folder in your system browser. Confirm
   that it shows **Trail noticeboard** and **Updates**.

> [!TIP]
> If Git commands are missing, check that Git is installed and restart VS Code.
> If a private clone prompts you to sign in, use the account with repository access.
> Keep an existing clone and open its root folder if the repo is already local.

**Check yourself** — you can point to the online repo and its corresponding
local folder, and explain which application shows the page preview.

[VS Code's illustrated Git quickstart](https://code.visualstudio.com/docs/sourcecontrol/quickstart)
· [Next: review and publish a commit](02-diff-commit-and-push.md)
