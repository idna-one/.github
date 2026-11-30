# Profil der Organisation IDNA One

Dieses Repo enthält das öffentliche Profil von [github.com/idna-one](https://github.com/idna-one).

| Pfad | Inhalt |
|---|---|
| `profile/README.md` | Profil-README, erscheint auf der Seite der Organisation |
| `profile/assets/` | Logos (hell/dunkel), Symbol und Produkt-Icons als SVG |
| `profile/assets/avatar.svg` + `.png` | Avatar der Organisation (1024 × 1024) |
| `profile/assets/social/` | Vorschaubilder der Repos (1280 × 640), Quelle als SVG |
| `profile/assets/build.mjs` | erzeugt Avatar und Vorschaubilder neu |
| `docs/screenshots/` | Screenshots für Pull Requests |

## Bilder neu erzeugen

```bash
NODE_PATH=<Ordner node_modules mit sharp> node profile/assets/build.mjs
```

Avatar und Vorschaubilder lassen sich nicht per API setzen. Die PNGs werden über die
Weboberfläche hochgeladen: Organisation → Settings → Profile („Upload new picture“) bzw.
Repo → Settings → General → Social preview.

Mehr zu IDNA One: [idna-one.de](https://idna-one.de)
