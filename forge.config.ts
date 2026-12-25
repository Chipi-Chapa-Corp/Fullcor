import type { ForgeConfig, ForgePackagerOptions } from "@electron-forge/shared-types";
import MakerFlatpak from "@electron-forge/maker-flatpak";
import { WebpackPlugin } from "@electron-forge/plugin-webpack";
import fs from "fs";
import path from "path";
import { globSync } from "glob";
import { spawnSync } from "child_process";
import rendererConfig from "./webpack.renderer.config";
import mainConfig from "./webpack.main.config";

const packagerConfig: ForgePackagerOptions = {
  appBundleId: "com.chipichapa.Fullcor",
  asar: false,
  icon: "./build/logo",
  name: "Fullcor",
  extraResource: ["NEWS.md", "src/defaultBackups", "build/logo.png"],
  appCopyright: "Copyright © 2018-2026 DygmaLab SL, Chipi-Chapa-Corp; distributed under the GPLv3",
};

const config: ForgeConfig = {
  packagerConfig,
  rebuildConfig: {},
  makers: [
    new MakerFlatpak(
      {
        options: {
          id: "com.chipichapa.Fullcor",
          bin: "Fullcor",
          productName: "Fullcor",
          genericName: "Dygma Keyboard Configurator",
          description: "Independent fork of Bazecor for configuring Dygma keyboards.",
          icon: { "512x512": "./build/logo.png" } as unknown as string,
          categories: ["Utility"],
          base: "org.electronjs.Electron2.BaseApp",
          baseVersion: "25.08",
          runtime: "org.freedesktop.Platform",
          runtimeVersion: "25.08",
          sdk: "org.freedesktop.Sdk",
          modules: [
            {
              name: "eudev",
              sources: [
                {
                  type: "git",
                  url: "https://github.com/eudev-project/eudev",
                  tag: "v3.2.14",
                  commit: "9e7c4e744b9e7813af9acee64b5e8549ea1fbaa3",
                },
              ],
              cleanup: [
                "/include",
                "/etc",
                "/libexec",
                "/sbin",
                "/lib/pkgconfig",
                "/man",
                "/share/aclocal",
                "/share/doc",
                "/share/gtk-doc",
                "/share/man",
                "/share/pkgconfig",
                "*.la",
                "*.a",
              ],
            },
          ],

          files: [
            ["build/com.chipichapa.Fullcor.desktop", "/app/share/applications/com.chipichapa.Fullcor.desktop"],
            ["build/com.chipichapa.Fullcor.metainfo.xml", "/app/share/metainfo/com.chipichapa.Fullcor.metainfo.xml"],
            ["build/logo.png", "/app/share/icons/hicolor/512x512/apps/com.chipichapa.Fullcor.png"],
          ],

          finishArgs: [
            "--device=all",
            "--env=ELECTRON_OZONE_PLATFORM_HINT=auto",
            "--env=XCURSOR_PATH=/run/host/user-share/icons:/run/host/share/icons",
            "--filesystem=/run/udev:ro",
            "--filesystem=~/Dygma:create",
            "--filesystem=host-etc",
            "--share=ipc",
            "--share=network",
            "--socket=fallback-x11",
            "--socket=wayland",
          ],
        },
      },
      ["linux"],
    ),
  ],
  plugins: [
    new WebpackPlugin({
      mainConfig,
      devContentSecurityPolicy: "connect-src 'self' *.github.com github.com objects.githubusercontent.com 'unsafe-eval';",
      renderer: {
        config: rendererConfig,
        entryPoints: [
          {
            html: "./src/renderer/index.html",
            js: "./src/renderer/index.tsx",
            name: "main_window",
            nodeIntegration: true,
            preload: {
              js: "./src/preload/preload.ts",
            },
          },
          {
            html: "./src/lens/renderer/index.html",
            js: "./src/lens/renderer/main.tsx",
            name: "lens_window",
            nodeIntegration: false,
            preload: {
              js: "./src/lens/preload/preload.ts",
            },
          },
        ],
      },
    }),
  ],
  hooks: {
    packageAfterPrune: async (_forgeConfig, buildPath, _electronVersion, platform) => {
      const rootYarnRc = path.resolve(__dirname, ".yarnrc");
      if (fs.existsSync(rootYarnRc)) {
        fs.copyFileSync(rootYarnRc, path.resolve(buildPath, ".yarnrc"));
      }

      const rootYarnLock = path.resolve(__dirname, "yarn.lock");
      if (fs.existsSync(rootYarnLock)) {
        fs.copyFileSync(rootYarnLock, path.resolve(buildPath, "yarn.lock"));
      }

      const packageJson = JSON.parse(fs.readFileSync(path.resolve(buildPath, "package.json")).toString());

      packageJson.dependencies = {
        serialport: "^12.0.0",
        usb: "^2.9.0",
        "uiohook-napi": "^1.5.4",
        "node-hid": "^3.1.1",
      };

      fs.writeFileSync(path.resolve(buildPath, "package.json"), JSON.stringify(packageJson));
      spawnSync("yarn", ["install", "--production"], {
        cwd: buildPath,
        stdio: "inherit",
        shell: true,
      });

      const prebuilds = globSync(`${buildPath}/**/prebuilds/*`);
      prebuilds.forEach(prebuildPath => {
        if (!prebuildPath.includes(platform)) {
          fs.rmSync(prebuildPath, { recursive: true });
        }
      });
    },
  },
  publishers: [],
};

export default config;
