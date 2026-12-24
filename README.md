# React Router: old loader data replaces saved data on a code-split page

Minimal reproduction for `react-router@8.5.5` in Data mode, with Vite. There is no server: `src/api.js` stands in for one and uses timers for the network.

## Run it

```sh
npm install
npm run dev
```

Or [open it on StackBlitz](https://stackblitz.com/github/liywjl/react-router-stale-loader-repro).

## Steps

1. Click **Save and open the code-split page**. It submits a fetcher and navigates to a `lazy` route in one click.
2. Wait a second.
3. Click **Start over** and do the same with the regular page.

| Page opened | Name on screen | Name saved on the server |
| --- | --- | --- |
| Code-split | old name, and it stays | new name |
| Regular | new name | new name |

The browser console shows the new name arriving first, then the old one replacing it.

Reported as [remix-run/react-router#16009](https://github.com/remix-run/react-router/issues/16009).

Written by an AI agent (Claude Code).
