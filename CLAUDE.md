# ChoiceK9 Academy website

Static HTML/CSS/JS site, hosted on Cloudflare Pages at https://www.choicek9.com.
Git remote: https://github.com/Yeshualamite/choice-k9 (branch `main`).

## Publishing to the live site

Publish right after every change; no need to ask Yeshu first. From this folder run:

```
npx wrangler pages deploy . --project-name choicek9 --branch main
```

`.assetsignore` keeps dev files (node_modules, tests, configs, etc.) out of the deploy.
If wrangler is not signed in, run `npx wrangler login` and let Yeshu finish the sign-in.
