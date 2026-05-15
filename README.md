# Hoop Codex Pet

Hoop, also known as 小坤球, is a basketball-themed Codex desktop pet inspired by the "鸡你太美" meme. It has gray hair, a yellow duck face, red cheeks, a black hoodie, and a basketball.

The project includes:

- a Codex desktop pet package in `pet/hoop/`
- a deployable web preview page in `public/`
- a downloadable install zip at `public/downloads/hoop-pet-install.zip`

## Preview

Run the web preview locally:

```bash
npm install
npm start
```

Then open:

```text
http://127.0.0.1:3000/
```

The preview page shows Hoop's animation states and provides a download button for the install zip.

## Install In Codex Desktop

Use Codex Desktop, not the web app or CLI. Codex Desktop `26.513.20950` or newer is recommended. If you do not see a Pets or desktop pet setting, update Codex Desktop first.

Copy the pet folder:

```text
pet/hoop/
```

to:

```text
~/.codex/pets/hoop/
```

The final files should be:

```text
~/.codex/pets/hoop/pet.json
~/.codex/pets/hoop/spritesheet.webp
```

Restart Codex Desktop, then open Settings and enable the desktop pet. Choose `Hoop` from the pet list.

## Prompt For First-Time Users

You can give someone this prompt after sending them the install zip:

```text
I sent you a custom Codex desktop pet zip. Please install it for me:

1. Unzip the file.
2. Find the `hoop/` folder. It should contain `pet.json` and `spritesheet.webp`.
3. Copy the whole `hoop/` folder into `~/.codex/pets/`.
4. Confirm the final paths are:
   `~/.codex/pets/hoop/pet.json`
   `~/.codex/pets/hoop/spritesheet.webp`
5. Tell me when it is done and remind me to restart Codex Desktop.

After restarting Codex Desktop, I will open Settings, enable the desktop pet, and choose `Hoop`.
```

## Animation States

Hoop includes idle blinking, waving, jumping, left/right dribbling, waiting, failed, review, and busy-running states.

The current Codex desktop pet window does not automatically roam around the desktop by itself. The package includes directional dribbling/running animation frames; Codex decides when to play each state.

## Build Zips

Rebuild the install zip:

```bash
npm run build:pet-zip
```

Build a Cowork-ready deploy zip:

```bash
npm run build:cowork-zip
```

The Cowork zip is written to `dist/hoop-cowork-web-deploy.zip`.

## License

MIT
