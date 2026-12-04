# Career District

A persistent, English-language junior-career simulation for Howard Zou.

## Published game

https://haoyangzou.com/career/

The public GitHub Pages edition supports four career desks, generated fictional cases, evidence selection, numerical worksheets, written recommendations, rules-based scoring, browser-local career progress, paused assignments, read-aloud briefings and save export/import. Each role retains its own active assignment. Companies and parameters vary; the first release has one core workflow per role, not unlimited authored business situations.

## AI service

`ai.mjs` implements NPC conversations and qualitative work reviews using the OpenAI Responses API. The model defaults to `gpt-4.1-mini` and can be configured with `OPENAI_MODEL`. Case facts are reconstructed from the seed on the backend, and AI cannot award XP or alter numerical scores. Conversation context includes only the brief, source data and reviewed evidence. AI reviews assess reasoning and English separately. Requests use `store: false`, bounded output lengths and a basic per-process rate limit.

The API key was created and saved separately in the local ignored `.env.local`. It is never included in this repository or the public website. A ChatGPT subscription does not pay for API usage.

Local server: `npm start` then open `http://127.0.0.1:4173/career/`. Node 20+ is sufficient; there are no dependencies. The server binds to loopback only, restricts Host and browser origins, and never serves environment files. The local server can only run where opening a listening port and outbound HTTPS are permitted.

For a private hosted backend, `npm run build` generates a self-contained Cloudflare Worker. Keep owner-only platform access enforced and configure the API key as a runtime secret outside source control. The Worker intentionally requires the same origin for AI requests. The complete private Worker game can be linked from the public page once deployed. Do not make an unprotected API publicly callable; the in-process rate limit is not a durable production quota system.

**Current deployment limitation:** GitHub Pages is live, but AI hosting was not completed because the execution environment denied outbound Git/DNS and local listening ports. The AI routes passed mocked integration checks; no successful live model call has been verified. The public game therefore clearly displays practice mode, uses explicitly labeled authored briefing prompts, and disables AI free-text dialogue and evaluation until a backend connection is verified.

## Verification

`npm test` checks financial consistency across 800 generated cases, option-order variation, save/import validation and isolated AI request behavior. `npm run build` then `node scripts/validate-artifact.mjs` checks the Worker artifact. A browser test completed a full M&A case and verified scoring, replay, journal entry and pause behavior on the published website.

## Source layout

- `web/`: browser game. These files are also published at the portfolio repository's `/career/` path.
- `server.mjs`: local HTTP adapter.
- `ai.mjs`: backend-only AI routes.
- `scripts/build.mjs`: bundles static assets and backend into a Worker.
- `tests/`: model and API boundary tests.

Progress is local to a browser. Import/export transfers it manually; automatic cross-device synchronization is not included. Promotion titles currently reflect XP and do not unlock additional authored job types.
