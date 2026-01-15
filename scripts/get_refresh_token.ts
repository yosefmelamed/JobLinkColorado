import readline from 'readline';
import { google } from 'googleapis';
import dotenv from 'dotenv';

dotenv.config();

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const clientId = process.env.GOOGLE_CLIENT_ID || '';
const clientSecret = process.env.GOOGLE_CLIENT_SECRET || '';
const redirectUri = process.env.GOOGLE_REDIRECT_URI || 'urn:ietf:wg:oauth:2.0:oob';

if (!clientId || !clientSecret) {
  console.error('Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your .env');
  process.exit(1);
}

const oAuth2Client = new google.auth.OAuth2(clientId, clientSecret, redirectUri);

const scopes = ['https://mail.google.com/'];

const authUrl = oAuth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: scopes,
  prompt: 'consent'
});

console.log('1) Visit the following URL in your browser and grant access:');
console.log(authUrl);
console.log('\n2) After approving the app, you will be given a code. Paste it here.');

rl.question('Enter authorization code: ', async (code) => {
  try {
    const { tokens } = await oAuth2Client.getToken(code.trim());
    console.log('\nReceived tokens:');
    console.log(tokens);
    console.log('\nAdd the following to your .env:');
    if (tokens.refresh_token) console.log(`GOOGLE_REFRESH_TOKEN=${tokens.refresh_token}`);
    if (tokens.access_token) console.log(`(access token - short lived) ACCESS_TOKEN=${tokens.access_token}`);
  } catch (err: any) {
    console.error('Error getting tokens:', err.message || err);
  } finally {
    rl.close();
  }
});
