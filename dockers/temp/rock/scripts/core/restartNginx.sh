#!/bin/bash
#criar arquivo se ele não existir
touch /var/log/rock/nginx.log
pgrep -f 'nginx' | xargs kill -9 2>&1 >/dev/null
cd /etc/init.d
nginx > /var/log/rock/nginx.log
tail -f /var/log/rock/nginx.log
# while true; do sleep 1d; done