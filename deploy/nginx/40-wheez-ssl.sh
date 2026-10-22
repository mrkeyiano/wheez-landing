#!/bin/sh
# Enables HTTPS on :443 when a certificate is mounted at /etc/nginx/certs
# (e.g. a Cloudflare Origin Certificate, for Cloudflare SSL mode "Full (strict)").
# Without certificates the container serves plain HTTP on :80 only.
set -e

CERT=/etc/nginx/certs/origin.pem
KEY=/etc/nginx/certs/origin.key
CONF=/etc/nginx/conf.d/ssl.conf

if [ -f "$CERT" ] && [ -f "$KEY" ]; then
  cat > "$CONF" <<EOF
server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    http2 on;
    server_name _;

    ssl_certificate     $CERT;
    ssl_certificate_key $KEY;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_session_cache   shared:SSL:10m;

    include /etc/nginx/snippets/wheez-site.conf;
}
EOF
  echo "wheez: HTTPS enabled on :443"
else
  rm -f "$CONF"
  echo "wheez: no certificate in /etc/nginx/certs, serving HTTP on :80 only"
fi
