# Playwright practice

My first automated tests with TypeScript and Playwright.

## What is tested
- `tests/limit.spec.ts`: a training model of a monthly transfer limit (boundary values, zero and negative amounts). It is not real bank code.
- `tests/example.spec.ts`: the Playwright starter example.

## How to run
```
npm ci
npx playwright install
npx playwright test
```

## CI
Tests run in GitHub Actions on Chromium, Firefox and WebKit.

## Not covered yet
- UI tests for a demo bank app
- Two transfers at the same time
- Cancelled transfers and the start of a new month

## AI help
I used an AI assistant (Claude) to learn and to write the test code. I ran the tests and checked that they fail when I add a bug.