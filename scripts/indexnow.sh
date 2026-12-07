#!/usr/bin/env bash
# Avisa a Bing, Yandex, Seznam, Naver… (IndexNow) de URLs nuevas o cambiadas.
# Uso: scripts/indexnow.sh https://ivanelectrico.com/noticias/slug/ [más URLs]
KEY=6ddf49a8e8760cc39fc535aa0ce7c71a
[ $# -eq 0 ] && { echo "Uso: $0 URL [URL…]"; exit 1; }
URLS=$(printf '"%s",' "$@"); URLS="[${URLS%,}]"
curl -s -o /dev/null -w "IndexNow: %{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"ivanelectrico.com\",\"key\":\"$KEY\",\"keyLocation\":\"https://ivanelectrico.com/$KEY.txt\",\"urlList\":$URLS}"
