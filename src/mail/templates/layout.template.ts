import { escapeHtml } from '../../common/utils/sanitize.util';

export function row(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#374151;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827;">${value}</td>
    </tr>`;
}

export function renderLayout(title: string, rowsHtml: string): string {
  return `<!doctype html>
<html lang="hy">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#f3f4f6;font-family:Arial, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="background-color:#111827;padding:20px 24px;">
          <span style="color:#ffffff;font-size:18px;font-weight:700;">${escapeHtml(title)}</span>
        </td>
      </tr>
      <tr>
        <td style="padding:8px 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${rowsHtml}
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
