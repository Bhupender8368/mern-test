#!/bin/sh
cd server/
./node_modules/.bin/pm2 kill
node node_modules/.bin/pm2 start -f src/index.js --watch
cd ../client/
npm start