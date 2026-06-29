import https from 'https';

const urls = [
  'https://ibb.co/s9q7NfGW'
];

async function fetchLink(url: string) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        const match = data.match(/https:\/\/i\.ibb\.co\/[^"']+/);
        resolve(match ? match[0] : null);
      });
    });
  });
}

async function run() {
  for (const url of urls) {
    const link = await fetchLink(url);
    console.log(link);
  }
}

run();
