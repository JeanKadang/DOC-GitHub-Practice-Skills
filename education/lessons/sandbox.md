# Practice repository

**15 min · Outcome** — a repository you own, with a working HTML page and an issue
for one small improvement. No server, extensions or paid AI plan are needed for setup.

| Before | After the final exercise |
| --- | --- |
| Home page with an Updates section | Home page with a Visiting hours link |
| No separate hours page | Hours page with a working link home |
| An issue describes both checks | A PR shows the changes and the checks you ran |

## Create the starter

1. In GitHub, create a practice repository named `trail-noticeboard-lab`. Add a
   README during setup. Use private visibility for solo practice if your account
   allows it. At work, use the team's approved training space and account.
2. In **Code**, choose **Add file → Create new file**. Name it `index.html`.
   Paste the starter below and commit it to the default branch. The repository
   owner can use their team's branch and review process if the practice repo has rules.
3. If you have cloned it already, open the local `index.html` in your browser.
   Expect to see the heading and one update.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Trail noticeboard</title>
</head>
<body>
  <main>
    <h1>Trail noticeboard</h1>
    <h2>Updates</h2>
    <p>The practice trail is open.</p>
  </main>
</body>
</html>
```

## File the practice issue

Enable **Issues** in the practice repository settings if the tab is missing
and your account permits it. Use this issue body.

```markdown
## Add a visiting hours page

- [ ] The home page links to `hours.html` with the text “Visiting hours”.
- [ ] The hours page shows “Daily, 08:00–18:00” and links back with “Home”.
- [ ] The existing Updates section and its paragraph are still present.
```

Keep the issue number. If you are using a shared sandbox, ask the owner to
set up the starter and create your own branch with a unique suffix.

[Next: open the repo in VS Code](vscode/01-open-a-clone.md)
