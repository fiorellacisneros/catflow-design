#!/bin/sh
# Uso: sh exportar.sh mi-presentacion.html
# Crea, junto al HTML, un PDF y una carpeta con un PNG por lámina.
set -e
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
[ -f "$1" ] || { echo "No encuentro el archivo: $1"; exit 1; }
DIR=$(cd "$(dirname "$1")" && pwd); NAME=$(basename "$1" .html); URL="file://$DIR/$NAME.html"
OUT="$DIR/$NAME-png"; mkdir -p "$OUT"
FLAGS="--headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=4000"
"$CHROME" $FLAGS --no-pdf-header-footer --print-to-pdf="$DIR/$NAME.pdf" "$URL" 2>/dev/null
N=$(grep -c '<section class="slide' "$1")
i=1
while [ "$i" -le "$N" ]; do
  "$CHROME" $FLAGS --force-device-scale-factor=1 --window-size=1920,1080 --screenshot="$OUT/$(printf %02d $i).png" "$URL?s=$i" 2>/dev/null
  i=$((i+1))
done
echo "Listo: $DIR/$NAME.pdf y $N láminas en $OUT/"
