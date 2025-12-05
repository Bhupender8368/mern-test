cd server/
rm -rf ./test-report.xml && Cl=true ./node_modules/.bin/jest --runInBand --testResultsProcessor ./node_modules/jest-junit-reporter --forceExit;
cd ../client/
rm -rf ./junit.xml && Cl=true ./node_modules/.bin/react-scripts test src/tests/App.test.js --testResultsProcessor \"jest-junit\" --watchAll=false