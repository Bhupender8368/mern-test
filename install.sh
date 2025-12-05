#!/bin/sh
cd ReactJS/
rm -rf .eslint-score.js
npm install
echo "React installation is done"
cd ../NodeJS/
npm install
echo "NodeJS installation is done"
node node_modules/db/dbCallDB.js
node node_modules/db/dbCallDB.js
sudo sysctl -w fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p
echo "All installations and setup are done. You are ready to go ahead!!!"-