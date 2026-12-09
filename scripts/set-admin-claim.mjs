/**
 * One-time local script to grant { admin: true } custom claim to your Firebase Auth user.
 * Runs locally on the Free Spark plan (no Cloud Functions required).
 *
 * Usage:
 *   1. Download Service Account JSON from Firebase Console -> Project Settings -> Service Accounts
 *   2. Save it as ./serviceAccountKey.json (gitignored)
 *   3. Run: node scripts/set-admin-claim.mjs your-admin-email@gmail.com
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const email = process.argv[2];
const customKeyArg = process.argv[3];
if (!email) {
  console.error('Usage: node scripts/set-admin-claim.mjs <admin-email> [path-to-service-account.json]');
  process.exit(1);
}

function findServiceAccountPath() {
  if (customKeyArg) return resolve(process.cwd(), customKeyArg);
  const defaultPath = resolve(process.cwd(), 'serviceAccountKey.json');
  if (existsSync(defaultPath)) return defaultPath;

  const rootMatch = readdirSync(process.cwd()).find(
    (name) => name.endsWith('.json') && name.includes('firebase-adminsdk')
  );
  return rootMatch ? resolve(process.cwd(), rootMatch) : null;
}

const keyPath = findServiceAccountPath();
if (!keyPath || !existsSync(keyPath)) {
  console.error('\n❌ Service account key file not found!');
  console.error('To generate it:');
  console.error('1. Open: https://console.firebase.google.com/project/first-2b6ec/settings/serviceaccounts/adminsdk');
  console.error('2. Click "Generate new private key" -> "Generate key".');
  console.error('3. Move/save the downloaded .json file into C:\\Collage\\New folder\\ (either as serviceAccountKey.json or its original firebase-adminsdk-*.json name),');
  console.error('   OR pass its path directly:');
  console.error(`   node scripts/set-admin-claim.mjs ${email} "C:\\Users\\<you>\\Downloads\\<key-file>.json"\n`);
  process.exit(1);
}

let initializeApp, cert, getAuth;
try {
  ({ initializeApp, cert } = await import('firebase-admin/app'));
  ({ getAuth } = await import('firebase-admin/auth'));
} catch {
  console.error('Missing firebase-admin. Install temporarily with: npm install --no-save firebase-admin');
  process.exit(1);
}

const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf8'));

initializeApp({
  credential: cert(serviceAccount),
});

const auth = getAuth();
const user = await auth.getUserByEmail(email);
await auth.setCustomUserClaims(user.uid, { admin: true });
console.log(`Granted { admin: true } custom claim to ${user.email} (UID: ${user.uid}).`);
console.log('Sign out and sign back in on /admin to refresh your ID token.');
