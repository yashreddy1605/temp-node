const {readFile, writeFile} = require('fs');

readFile('./content/first.txt', 'utf8', (err, first) => {
  if (err) {
    console.error(err);
    return;
  }
  const firstData = first;
    readFile('./content/second.txt', 'utf8', (err, second) => {
        if (err) {
            console.error(err);
            return;
        }
        const secondData = second;
        writeFile(
            './content/result-async.txt',
            `Here is the result: ${firstData}, ${secondData}`,
            { flag: 'a' },
            (err) => {
                if (err) {
                    console.error(err);
                    return;
                }
                console.log('Write operation complete');
            }
        );
    });
} );
