# Haoyang Zou portfolio

Static HTML/CSS/JavaScript portfolio at https://haoyangzou.com.

## Local preview

Run `python3 -m http.server 8765` from the repository root and visit http://localhost:8765.

## Deployment

GitHub Pages publishes the `main` branch through GitHub's managed **pages build and deployment** workflow (`dynamic/pages/pages-build-deployment`). The `CNAME` file retains `haoyangzou.com`. No dependency installation or application build is required. Push a reviewed commit to `main`, check its Pages workflow run, and verify the live HTML and downloads. Revert the relevant commit to roll back.

## Content

- `index.html`: portfolio content and EN/ZH/JA strings.
- `theme.css`: active responsive styles; `style.css` is retained legacy content.
- `script.js`: language persistence and mobile navigation.
- `assets/oracle-report.pdf` and `assets/oracle-model.xlsx`: original equity research.
- `assets/Oracle_Credit_Analysis.pdf`: companion credit analysis.
- `assets/Haoyang_Zou_Resume.pdf`: PDF converted from the supplied resume.

Keep all three language attributes synchronized when editing translated text. Research and role disclosures use native `details`/`summary` controls, which also work without JavaScript. Update stylesheet, script and resume query versions when replacing cached files.
