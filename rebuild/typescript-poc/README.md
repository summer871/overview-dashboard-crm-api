# TypeScript + React Apps Script proof - POC-0.1.0
Prepared 2026-12-23. Local test only. No MagicTouch data, credentials, triggers, or real dashboard source were accessed or changed.

Verified with Node v24.24.0, npm 11.6.2, TypeScript 5.9.3, React 19.2.0, Vite 6.3.6. Type checks, Vite build, backend JS compilation, self-contained HTML packaging and local VM syntax/contract checks passed. The browser call to google.script.run and hosted Apps Script iframe behavior are UNPROVEN until a real test deployment is authorized and verified.

The generated files in `build/appscript/` are a candidate for an isolated proof project, NOT replacements for the existing Executive Overview Dashboard. Do not upload them to the existing project without explicit target and governed release preflight. No production deployment is authorized.
## Reproduce

Run from this directory with Node.js 24 and npm:

```sh
npm ci
npm run build
npm run verify
```

The compiled payload is `build/appscript/{Code.js,Index.html,appsscript.json}`. SHA-256 of the local validated artifacts:

- Index.html: `1cb1afecdac610f91b700671cfee680e7bf050f59c179a821b7cff058c679b8e`
- Code.js: `5a3cd252375802e499b57cbf62fdc7e4640d74ad6a3e6529597b47c161dd4f35`
- appsscript.json: `afd6148f8577189f940c3988153b6a49c7f86d44d119dd31802e27fc5057a8f5`

## Next: live test (not yet performed)

Await the reusable, governed GitHub Actions workflow. Configure a newly created standalone TEST Apps Script project (not the legacy script), pin its verified project ID and source mapping to these three generated files, verify remote source, and test the private test URL. Load the page, click Test Apps Script connection, and verify `Passed` / `POC-0.1.0` plus execution evidence. No triggers, customer data, secrets, production web app or production deployment.
