/**
 * /api/auth.js — Step 1: Redirect user to GitHub OAuth consent screen
 */
export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID || 'Ov23lieIr8Pb2vs01r0r';
  const state = Math.random().toString(36).slice(2);

  res.setHeader('Set-Cookie', `oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600`);

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: 'https://datadriven.services.vercel.app/api/callback',
    scope: 'repo',
    state,
  });

  res.redirect(`https://github.com/login/oauth/authorize?${params}`);
}
