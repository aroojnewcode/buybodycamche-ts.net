# buybf6cheats.net

Battlefield 6 cheat storefront (Astro). Domain: **buybf6cheats.net**.

Repository: [rijaroziroti/buybf6che-ats.net](https://github.com/rijaroziroti/buybf6che-ats.net)

## Local development

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:4321/** or **http://localhost:4321/** (if 4321 is busy, the dev script tries 4322–4325 and prints the URL).

LAN testing from other devices: `npm run dev:lan`

### Production-like preview (after build)

```bash
npm run build
npm run start
```

Default **http://localhost:3000/** — if the port is taken, `serve.mjs` auto-tries 3001, 3002, …

### Localhost not loading?

1. Run `npm install` from this project folder.
2. Use the URL printed in the terminal (not an old tab on the wrong port).
3. `npm run dev:stop` then `npm run dev` if Astro was left in a bad state.
4. For preview: run `npm run build` before `npm run start` (needs a `dist/` folder).

## Build

```bash
npm run build
npm run preview
```