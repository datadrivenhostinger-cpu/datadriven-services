/**
 * /api/callback.js — Step 2: Exchange GitHub OAuth code for access token
 *
 * GitHub redirects here after user authorizes. We exchange the code for a token
 * and postMessage it back to the Decap CMS opener window.
 */

export default async function handler(req, res) {
  const { code } = req.query;

  if (!code) {
    return res.status(400).send('Missing code parameter');
  }

  const clientId = process.env.GITHUB_CLIENT_ID || 'Ov23lieIr8Pb2vs01r0r';
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  if (!clientSecret) {
    return res.status(500).send('GITHUB_CLIENT_SECRET not configured in Vercel env vars.');
  }

  try {
    const response = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const data = await response.json();

    if (data.error || !data.access_token) {
      const errMsg = JSON.stringify({ error: data.error || 'No token received' });
      return res.send(`<!DOCTYPE html><html><body><script>
        (function() {
          window.opener && window.opener.postMessage('authorization:github:error:${errMsg}', '*');
          window.close();
        })();
      <\/script></body></html>`);
    }

    // Send token back to CMS via postMessage (Netlify CMS OAuth proxy format)
    const tokenPayload = JSON.stringify({ token: data.access_token, provider: 'github' });

    res.setHeader('Content-Type', 'text/html');
    res.send(`<!DOCTYPE html><html><body><script>
      (function() {
        var payload = ${JSON.stringify('authorization:github:success:' + tokenPayload)};
        function receiveMessage(e) {
          window.opener.postMessage(payload, e.origin);
        }
        window.addEventListener('message', receiveMessage, false);
        window.opener.postMessage('authorizing:github', '*');
      })();
    <\/script></body></html>`);
  } catch (err) {
    res.status(500).send('OAuth exchange failed: ' + err.message);
  }
}
