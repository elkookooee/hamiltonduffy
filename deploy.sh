#!/bin/bash
# Copy site files to the nginx web root
set -e
mkdir -p /var/www/website
rsync -a --delete --exclude deploy.sh --exclude '.git' /root/website/ /var/www/website/
chown -R www-data:www-data /var/www/website
echo "Deployed."
