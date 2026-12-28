// Coodley — branded auth emails (verify email / reset password).
//
// Firebase's default emails show the Firebase project id in the subject and
// footer and are sent from a shared firebaseapp.com domain, which is why they
// land in spam. We generate the action link with firebase-admin and send the
// email ourselves (via Resend, from the Coodley domain) using these templates.
//
// Rules: table layout + inline styles only (email clients ignore <style>),
// every text mention says only "Coodley" — never the Firebase project id.

const BRAND = 'Coodley';
const ACCENT = '#6c5ce7';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function layout({ preheader, heading, intro, buttonLabel, link, outro, siteUrl }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(BRAND)}</title>
</head>
<body style="margin:0;padding:0;background:#f4f5fb;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f5fb;padding:32px 12px;">
  <tr>
    <td align="center">
      <table role="presentation" width="480" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:480px;background:#ffffff;border-radius:16px;border:1px solid #e6e8f2;">
        <tr>
          <td style="padding:28px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;">
            <span style="display:inline-block;background:${ACCENT};color:#ffffff;font-weight:700;font-size:16px;line-height:1;padding:9px 11px;border-radius:9px;">&lt;/&gt;</span>
            <span style="font-size:20px;font-weight:700;color:#1b1d2e;vertical-align:middle;padding-left:8px;">${esc(BRAND)}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;">
            <h1 style="margin:0 0 12px 0;font-size:22px;line-height:1.3;color:#1b1d2e;">${esc(heading)}</h1>
            <p style="margin:0;font-size:15px;line-height:1.6;color:#4a4d63;">${intro}</p>
          </td>
        </tr>
        <tr>
          <td align="left" style="padding:26px 32px 6px 32px;font-family:Arial,Helvetica,sans-serif;">
            <a href="${esc(link)}" target="_blank" style="display:inline-block;background:${ACCENT};color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:13px 28px;border-radius:10px;">${esc(buttonLabel)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;">
            <p style="margin:0;font-size:13px;line-height:1.6;color:#6b6e85;">${outro}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;">
            <p style="margin:0 0 4px 0;font-size:12px;color:#8a8da3;">If the button does not work, paste this link into your browser:</p>
            <p style="margin:0;font-size:12px;line-height:1.5;word-break:break-all;"><a href="${esc(link)}" target="_blank" style="color:${ACCENT};">${esc(link)}</a></p>
          </td>
        </tr>
        <tr>
          <td style="padding:26px 32px 28px 32px;font-family:Arial,Helvetica,sans-serif;">
            <div style="border-top:1px solid #e6e8f2;padding-top:16px;font-size:12px;line-height:1.6;color:#8a8da3;">
              You received this email because a request was made on ${esc(BRAND)}. If this was not you, ignore this email.<br>
              &copy; ${esc(BRAND)} &middot; <a href="${esc(siteUrl)}" target="_blank" style="color:#8a8da3;">${esc(siteUrl.replace(/^https?:\/\//, ''))}</a>
            </div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

export function verifyEmailTemplate({ link, siteUrl }) {
  const subject = `Verify your email – ${BRAND}`;
  const html = layout({
    preheader: `${BRAND} account: verify your email.`,
    heading: 'Verify your email',
    intro: `${esc(BRAND)} welcomes you! Click the button below to verify your email and start learning.`,
    buttonLabel: 'Verify Email',
    link,
    outro: 'This link expires in a few hours. If you cannot find the email in your inbox, <b>check your spam or junk folder</b>.',
    siteUrl,
  });
  const text = [
    `${BRAND} welcomes you!`,
    '',
    'Open this link to verify your email:',
    link,
    '',
    'If you cannot find the email in your inbox, check your spam or junk folder.',
    'If this was not you, ignore this email.',
    '',
    `— ${BRAND}`,
  ].join('\n');
  return { subject, html, text };
}

export function resetPasswordTemplate({ link, siteUrl }) {
  const subject = `Reset your password – ${BRAND}`;
  const html = layout({
    preheader: `${BRAND} account: reset your password.`,
    heading: 'Reset your password',
    intro: `We received a request to reset your ${esc(BRAND)} account password. Set a new one with the button below.`,
    buttonLabel: 'Reset Password',
    link,
    outro: 'This link expires in a few hours and works only once. If you cannot find the email in your inbox, <b>check your spam or junk folder</b>.',
    siteUrl,
  });
  const text = [
    `${BRAND} account: open this link to reset your password:`,
    link,
    '',
    'If you cannot find the email in your inbox, check your spam or junk folder.',
    'If you did not request this, ignore this email. Your password will not change.',
    '',
    `— ${BRAND}`,
  ].join('\n');
  return { subject, html, text };
}
