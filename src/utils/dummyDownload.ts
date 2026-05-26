/**
 * Generates and triggers download of a valid minimal PDF file client-side.
 */
export const downloadDummyPDF = (
  filename: string,
  title: string,
  subtitle?: string,
  fields?: Record<string, string>
) => {
  const fieldsString = fields
    ? Object.entries(fields)
        .map(([k, v]) => `(${k}: ${v}) Tj T*`)
        .join("\n")
    : "";

  const streamContent = `BT
/F1 20 Tf
100 700 Td
(${title}) Tj T*
100 660 Td
/F1 12 Tf
(${subtitle || ""}) Tj T* T*
100 600 Td
${fieldsString}
ET`;

  const streamLength = streamContent.length;

  const pdfContent = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents 4 0 R >>
endobj
4 0 obj
<< /Length ${streamLength} >>
stream
${streamContent}
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000056 00000 n 
0000000111 00000 n 
0000000244 00000 n 
trailer
<< /Size 5 /Root 1 0 R >>
startxref
${312 + streamLength}
%%EOF`;

  const blob = new Blob([pdfContent], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
