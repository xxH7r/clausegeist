// Google Cloud access token for the scan API, without any stored key file.
// - Local dev: scripts/dev.mjs puts a short-lived token from `gcloud auth print-access-token` in VERTEX_ACCESS_TOKEN.
// - On Vercel: Vercel signs a short-lived OIDC token for each function request; Google's Security Token Service trusts
//   it through a Workload Identity pool, and the federated token impersonates the clausegeist-scan service account,
//   whose only role is Vertex AI User. (The project's organisation policy forbids service-account key files.)
// Files whose name starts with "_" are not exposed by Vercel as routes.
'use strict';

let cache = null; // { token, exp }

async function json(url, opts) {
  const r = await fetch(url, opts);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(url.split('/')[2] + ' ' + r.status + ' ' + [j.error && (j.error.message || j.error), j.error_description].filter(Boolean).join(': ')), { status: 500 });
  return j;
}

async function getAccessToken(req) {
  if (process.env.VERTEX_ACCESS_TOKEN) return process.env.VERTEX_ACCESS_TOKEN;
  if (cache && cache.exp - Date.now() > 5 * 60 * 1000) return cache.token;

  const oidc = (req && req.headers && req.headers['x-vercel-oidc-token']) || process.env.VERCEL_OIDC_TOKEN;
  const env = k => String(process.env[k] || '').trim();
  const num = env('GCP_PROJECT_NUMBER'), pool = env('GCP_WIF_POOL'), prov = env('GCP_WIF_PROVIDER'), sa = env('GCP_SERVICE_ACCOUNT');
  if (!oidc || !num || !pool || !prov || !sa) throw Object.assign(new Error('Google Cloud access is not configured'), { status: 500 });

  const sts = await json('https://sts.googleapis.com/v1/token', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grantType: 'urn:ietf:params:oauth:grant-type:token-exchange',
      audience: `//iam.googleapis.com/projects/${num}/locations/global/workloadIdentityPools/${pool}/providers/${prov}`,
      scope: 'https://www.googleapis.com/auth/cloud-platform',
      requestedTokenType: 'urn:ietf:params:oauth:token-type:access_token',
      subjectToken: oidc, subjectTokenType: 'urn:ietf:params:oauth:token-type:jwt'
    })
  });
  const imp = await json(`https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${encodeURIComponent(sa)}:generateAccessToken`, {
    method: 'POST', headers: { Authorization: 'Bearer ' + sts.access_token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ scope: ['https://www.googleapis.com/auth/cloud-platform'], lifetime: '3600s' })
  });
  cache = { token: imp.accessToken, exp: Date.parse(imp.expireTime) || Date.now() + 50 * 60 * 1000 };
  return cache.token;
}

module.exports = { getAccessToken };
