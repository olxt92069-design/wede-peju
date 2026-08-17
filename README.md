# Transaksi Dummy

Website dummy riwayat transaksi yang siap digunakan di GitHub Pages.

## Struktur

- `index.html`
- `style.css`
- `script.js`

## GitHub Pages

Upload ketiga file tersebut langsung ke root repository.

Set:
- Settings
- Pages
- Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

## URL

Halaman normal:
`https://USERNAME.github.io/NAMA-REPOSITORY/`

Mode admin dummy:
`https://USERNAME.github.io/NAMA-REPOSITORY/?admin=1`

Mode admin memungkinkan perubahan data dummy:
- tipe transaksi
- payment method
- nominal
- tanggal dan jam
- status

Data disimpan di localStorage browser dan hanya untuk demo/testing.
