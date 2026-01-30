#!/bin/sh
# Author: Greenify VietNam (greenifyvn@gmail.com)

set +x
SHA=$(git rev-parse HEAD)

echo "*** Deploy ***"

rm -rf build
git pull origin
yarn
yarn build
pm2 restart 0

echo "*** End ***"
