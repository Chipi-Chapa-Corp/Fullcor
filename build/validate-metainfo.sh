#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
appstreamcli validate --no-net --strict --explain "$DIR/com.chipichapa.Fullcor.metainfo.xml"
desktop-file-validate "$DIR/com.chipichapa.Fullcor.desktop"
