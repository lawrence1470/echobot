const https = require('https');

const options = {
  hostname: 'api.sendblue.co',
  path: '/api/send-message',
  method: 'GET',
  headers: {
    'sb-api-key-id': '5e5d392fd2d7a7a0b2aa2992e12dc8c2',
    'sb-api-secret-key': '724947e4fe1eee07b524b518691ebcaf'
  }
};

https.get(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => console.log(data));
}).on('error', (err) => console.error(err));
