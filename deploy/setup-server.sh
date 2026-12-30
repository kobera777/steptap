#!/bin/bash
# Разовая подготовка сервера (root). Запускать из папки с steptap-deploy и steptap.service:
#   bash setup-server.sh "ssh-ed25519 AAAA… steptap-deploy"
# Сайт переезжает с PM2/root (порт 3000) на пользователя steptap (порт 3001) без остановки.
# Старая папка /var/www/steptap остаётся на месте как запасной вариант.
set -euo pipefail
PUBKEY=${1:?нужен открытый ключ}
[[ "$PUBKEY" =~ ^ssh-ed25519\ [A-Za-z0-9+/=]+(\ [A-Za-z0-9._-]+)?$ ]] || { echo "неверный ключ"; exit 1; }
OLD=/var/www/steptap
BASE=/srv/steptap
# Доступы лежат отдельно и принадлежат root: сайт не может изменить свой ключ.
HOME_DIR=/home/steptap
CONF=/etc/nginx/sites-available/steptap
cd "$(dirname "$0")"

echo "1. Пользователь и папки"
id steptap >/dev/null 2>&1 || useradd --system --user-group --home-dir "$HOME_DIR" --no-create-home --shell /bin/bash steptap
install -d -o root -g root -m 755 "$HOME_DIR"
install -d -o steptap -g steptap -m 755 "$BASE" "$BASE/releases" "$BASE/logs"
install -d -o root -g steptap -m 750 "$HOME_DIR/.ssh"
install -m 755 steptap-deploy /usr/local/bin/steptap-deploy
install -m 644 steptap.service /etc/systemd/user/steptap.service

echo "2. Ключ GitHub: только команда публикации"
printf 'restrict,command="/usr/local/bin/steptap-deploy" %s\n' "$PUBKEY" > "$HOME_DIR/.ssh/authorized_keys"
chown root:steptap "$HOME_DIR/.ssh/authorized_keys"
chmod 640 "$HOME_DIR/.ssh/authorized_keys"

echo "3. Копия работающей версии"
SHA=$(git -C "$OLD" rev-parse HEAD)
SEED="$BASE/releases/$(date +%Y%m%d-%H%M%S)-${SHA:0:7}"
mkdir "$SEED"
cp -a "$OLD"/{.next,node_modules,public,package.json,next.config.ts} "$SEED/"
echo "$SHA" > "$SEED/public/version.txt"
chown -R steptap:steptap "$SEED"
runuser -u steptap -- ln -sfn "$SEED" "$BASE/current"

echo "4. Служба"
loginctl enable-linger steptap
RUN="/run/user/$(id -u steptap)"
for _ in $(seq 20); do [ -S "$RUN/systemd/private" ] && break; sleep 0.5; done
install -d -o root -g root -m 755 "$HOME_DIR/.config" "$HOME_DIR/.config/systemd" "$HOME_DIR/.config/systemd/user" "$HOME_DIR/.config/systemd/user/default.target.wants"
ln -sfn /etc/systemd/user/steptap.service "$HOME_DIR/.config/systemd/user/default.target.wants/steptap.service"
runuser -u steptap -- env XDG_RUNTIME_DIR="$RUN" systemctl --user daemon-reload
runuser -u steptap -- env XDG_RUNTIME_DIR="$RUN" systemctl --user restart steptap.service
for i in $(seq 30); do
  [ "$(curl -fsS -m 5 http://127.0.0.1:3001/version.txt 2>/dev/null)" = "$SHA" ] && break
  [ "$i" -lt 30 ] || { echo "новая служба не ответила — nginx не тронут, сайт работает по-старому"; exit 1; }
  sleep 1
done

echo "5. nginx: 3000 -> 3001"
BACKUP="/root/nginx-steptap-$(date +%Y%m%d-%H%M%S).conf"
cp -a "$CONF" "$BACKUP"
restore() { cp -a "$BACKUP" "$CONF"; systemctl reload nginx; echo "возвращён старый nginx"; exit 1; }
sed -i 's#proxy_pass http://127\.0\.0\.1:3000;#proxy_pass http://127.0.0.1:3001;#' "$CONF"
nginx -t || restore
systemctl reload nginx
sleep 2
[ "$(curl -fsS -m 10 https://steptap.ru/version.txt)" = "$SHA" ] || restore

echo "6. Старый процесс PM2"
pm2 delete steptap
pm2 save --force
echo "ГОТОВО. Прежний nginx: $BACKUP"
echo "Вернуть старую схему: cd $OLD && pm2 start npm --name steptap -- start && cp $BACKUP $CONF && systemctl reload nginx"
