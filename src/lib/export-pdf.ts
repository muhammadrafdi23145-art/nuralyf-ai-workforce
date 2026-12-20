export interface ExportRoute {
  skillName: string;
  department: string;
  reason: string;
  output: string;
}

export function exportReportToPdf(data: {
  prompt: string;
  intent: string;
  executiveSummary: string;
  routes: ExportRoute[];
  timestamp: string;
}) {
  const win = window.open("", "_blank");
  if (!win) return;

  const cardsHtml = data.routes
    .map(
      (r) => `
      <div style="border:1px solid #e2e8f0; border-radius:12px; padding:16px; margin-bottom:14px; page-break-inside:avoid;">
        <div style="font-size:11px; font-weight:700; color:#b45309; text-transform:uppercase; margin-bottom:4px;">
          ${r.department} · ${r.skillName}
        </div>
        <div style="font-size:12px; color:#64748b; font-style:italic; margin-bottom:8px;">
          ${r.reason}
        </div>
        <div style="font-size:13px; color:#0f172a; white-space:pre-line; line-height:1.6;">
          ${r.output}
        </div>
      </div>
    `
    )
    .join("");

  win.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Laporan Nuralyf AI Workforce</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; padding: 36px; color: #0f172a; }
          @media print { body { padding: 16px; } }
        </style>
      </head>
      <body>
        <div style="border-bottom:2px solid #0f172a; padding-bottom:12px; margin-bottom:20px;">
          <h1 style="margin:0; font-size:22px;">Nuralyf Group · AI Workforce Report</h1>
          <p style="margin:4px 0 0; font-size:12px; color:#64748b;">
            Dibuat: ${new Date(data.timestamp).toLocaleString("id-ID")}
          </p>
        </div>

        <p style="font-size:13px;"><strong>Perintah:</strong> ${data.prompt}</p>
        <p style="font-size:13px;"><strong>Intent:</strong> ${data.intent}</p>

        <div style="background:#fef3c7; border-left:4px solid #f59e0b; padding:14px; border-radius:6px; margin:16px 0 22px;">
          <div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; margin-bottom:4px;">
            Ringkasan Eksekutif
          </div>
          <div style="font-size:13px; line-height:1.6; white-space:pre-line;">
            ${data.executiveSummary}
          </div>
        </div>

        <h2 style="font-size:15px; margin-bottom:12px;">Analisis Per Departemen</h2>
        ${cardsHtml}

        <script>
          window.onload = () => { window.print(); };
        </script>
      </body>
    </html>
  `);
  win.document.close();
}