#!/bin/sh
# Usage : ./maj-version.sh "Ce qui change"  → incrémente la version dans structure.html ET version.json
set -e
cd "$(dirname "$0")"
J=$(date +%Y-%m-%d)
ACT=$(sed -n "s/^const APP_VERSION='\(.*\)';/\1/p" structure.html)
case "$ACT" in "$J".*) N=$(( ${ACT##*.} + 1 ));; *) N=1;; esac
V="$J.$N"
sed -i "s/^const APP_VERSION='.*';/const APP_VERSION='$V';/" structure.html elec.html
NOTE=$(printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g')
printf '{"v":"%s","note":"%s"}\n' "$V" "$NOTE" > version.json
echo "Version $V"
