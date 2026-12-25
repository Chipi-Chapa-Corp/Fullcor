# Fullcor

> [!NOTE]
> Fullcor is an independent fork of [Bazecor](https://github.com/Dygmalab/Bazecor) by Dygma Lab S.L., maintained by [Chipi-Chapa-Corp](https://github.com/Chipi-Chapa-Corp) with custom quality-of-life improvements and Linux Flatpak releases.

![Fullcor screenshot](data/screenshot.png)

## About

Fullcor is a graphical configurator for Dygma keyboards (Raise, Raise 2, Defy, and Sonsei). It configures keymaps, macros, per-key and underglow LED lighting, and firmware directly on the keyboard without requiring external tools.

## Install (Linux Flatpak)

Add the Fullcor Flatpak repository and install:

```bash
flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
flatpak remote-add --user --if-not-exists fullcor https://chipi-chapa-corp.github.io/Fullcor/flatpak/fullcor.flatpakrepo
flatpak install --user fullcor com.chipichapa.Fullcor
```

Standalone `.flatpak` bundles are also published on [GitHub Releases](https://github.com/Chipi-Chapa-Corp/Fullcor/releases).

## Development

Requires Node.js >= 22.14.0, Yarn (via Corepack), `flatpak-builder`, `ostree`, `elfutils`, `libudev-dev`, and `libusb-1.0-0-dev`.

```bash
yarn install --frozen-lockfile
yarn start
```

Build the Flatpak bundle:

```bash
yarn make-flatpak
```

Run tests:

```bash
yarn test --run
```

## License

GPL-3.0-only, inherited from [Dygmalab/Bazecor](https://github.com/Dygmalab/Bazecor). See [COPYING](COPYING).
