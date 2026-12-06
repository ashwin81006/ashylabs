// Vercel Serverless Function: POST /api/report
// Set REPORT_EMAIL in your Vercel Project Settings -> Environment Variables
// so your email address is never exposed in client-side code.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const targetEmail = process.env.REPORT_EMAIL;
  if (!targetEmail) {
    return res.status(500).json({ error: 'REPORT_EMAIL environment variable is not configured.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: body._subject || '[TechByAshy] New Report',
        _template: 'table',
        Type: body.Type || 'Bug Report',
        Product: body.Product || 'General',
        Platform: body.Platform || 'Unknown',
        Severity: body.Severity || 'N/A',
        From: body.From || 'Anonymous',
        Email: body.Email || 'Not provided',
        Summary: body.Summary || '',
        Details: body.Details || '',
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'Upstream mail relay failed.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to process report.' });
  }
}
