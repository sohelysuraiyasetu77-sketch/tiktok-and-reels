# Digital Motion BD

A responsive short-video web-app prototype with an installable Android PWA shell.

Open `index.html` in a browser or serve this folder over HTTP. For a local preview:

```sh
python3 -m http.server 8000
```

The profile, photos, preferences, likes, and selected videos are stored only in the current browser/device (IndexedDB and local storage). Video files are limited to 200 MB per upload. This prototype does not provide online accounts, server-side uploads, cross-device sync, or cloud video sharing.
