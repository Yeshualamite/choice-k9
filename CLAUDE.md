# ChoiceK9 Academy website

Static HTML/CSS/JS site, hosted on Cloudflare Pages at https://www.choicek9.com.
Git remote: https://github.com/Yeshualamite/choice-k9 (branch `main`).

## Publishing to the live site

Publish right after every change; no need to ask Yeshu first. From this folder run:

```
node tools/deploy.mjs
```

`tools/deploy.mjs` publishes only the committed site files, leaving out what `.assetsignore` lists (wrangler itself ignores that file). Commit before publishing.
If wrangler is not signed in, run `npx wrangler login` and let Yeshu finish the sign-in.
