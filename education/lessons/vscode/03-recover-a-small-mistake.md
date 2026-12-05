# Recover a small mistake in VS Code

**10 min · Outcome** — remove an unwanted draft edit while keeping the work you
already committed. Start on your practice branch with a clean working tree.

| Where the mistake is | Action | Result |
| --- | --- | --- |
| In a staged change | **Unstage Changes** | Keep the edit and remove it from the next commit |
| In an uncommitted file edit you want to drop | **Discard Changes** on that file | Restore the file to its Git state and lose that edit |
| In a commit already shared | Revert the commit through the repo's normal PR process | Create a new commit that reverses it and preserves history |
| In an incoming merge | Read both sides and edit the merge result | Preserve the intended content from both contributors |

## Try it

1. In `index.html`, add a temporary paragraph in the Updates section. Save,
   review the diff, and stage that file. Do not commit the temporary paragraph.
2. Use **−** beside the file under **Staged Changes** to unstage it. Confirm
   the paragraph still exists in the editor and the file is under **Changes**.
3. Reopen the diff. If the temporary paragraph is the only edit in the file,
   use **Discard Changes** on `index.html` and accept the confirmation for
   that practice edit. Source Control should show no changes.

<!-- markdownlint-disable MD033 -->

<details>
<summary>What if someone else changed the same paragraph?</summary>

Read the current text and the incoming text in the merge editor. Write a
result that keeps both intended facts, preview the page, then stage the resolved
file. If an earlier change is already shared and should be reversed, follow the
[undo and conflict examples in Module 1.2](../../1_beginners/module-1-2-local-git-basics.md).

</details>

<!-- markdownlint-enable MD033 -->

**Check yourself** — GitHub still shows your README commit, and your temporary
paragraph has disappeared locally.

[Next: choose how to use Copilot](../copilot/01-choose-the-right-copilot-tool.md)
