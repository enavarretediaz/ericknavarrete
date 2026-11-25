// Minimal pure-TypeScript PDF generator for instant client-side CV download
// No external network calls or popup windows required (iframe-safe).

function sanitizePdfText(text: string): string {
  // Normalize accented Spanish characters into clean WinAnsi / ASCII-safe octal or standard ASCII
  // so every PDF viewer renders crisp readable text without encoding artifacts.
  const normalized = text
    .replace(/á/g, 'a')
    .replace(/é/g, 'e')
    .replace(/í/g, 'i')
    .replace(/ó/g, 'o')
    .replace(/ú/g, 'u')
    .replace(/Á/g, 'A')
    .replace(/É/g, 'E')
    .replace(/Í/g, 'I')
    .replace(/Ó/g, 'O')
    .replace(/Ú/g, 'U')
    .replace(/ñ/g, 'n')
    .replace(/Ñ/g, 'N')
    .replace(/ü/g, 'u')
    .replace(/·/g, '-')
    .replace(/–|—/g, '-')
    .replace(/[^\x20-\x7E]/g, '');

  return normalized.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter: number;
  color?: [number, number, number];
}

export function downloadErickCvPdf(): void {
  const lines: PdfLine[] = [
    { text: 'ERICK NAVARRETE', size: 20, bold: true, gapAfter: 18, color: [0.4, 0.21, 0.52] },
    {
      text: 'Graphic, Visual & UI/UX Designer  |  +10 anos de experiencia',
      size: 10.5,
      bold: true,
      gapAfter: 14,
      color: [0.18, 0.18, 0.2],
    },
    {
      text: 'Espana (Oliva / Gandia / Valencia / Palma de Mallorca)  |  Remoto / Hibrido / Presencial',
      size: 9,
      gapAfter: 12,
      color: [0.35, 0.35, 0.4],
    },
    {
      text: 'Email: enavarretediaz@gmail.com  |  LinkedIn: linkedin.com/in/enavarretediaz  |  Behance: behance.net/enavarrete',
      size: 9,
      gapAfter: 20,
      color: [0.35, 0.35, 0.4],
    },
    { text: 'PERFIL PROFESIONAL', size: 11, bold: true, gapAfter: 14, color: [0.4, 0.21, 0.52] },
    {
      text: 'Disenador Visual, UI/UX y Web con mas de 10 anos transformando complejidad visual en interfaces claras,',
      size: 9.5,
      gapAfter: 12,
    },
    {
      text: 'marcas solidas y sistemas de diseno escalables en Figma. Espanol nativo + Ingles B2.',
      size: 9.5,
      gapAfter: 18,
    },
    {
      text: 'EXPERIENCIA PROFESIONAL',
      size: 11,
      bold: true,
      gapAfter: 14,
      color: [0.4, 0.21, 0.52],
    },
    {
      text: 'Zulma Reyo School of Consciousness - Alquimia Interior | Graphic & UX/UI Designer (Nov. 2025 - Actualidad)',
      size: 9.5,
      bold: true,
      gapAfter: 12,
    },
    {
      text: 'Web Design System en Figma bajo Atomic Design, maquetacion web, piezas y miniaturas YouTube con IA.',
      size: 9,
      gapAfter: 15,
      color: [0.28, 0.28, 0.32],
    },
    {
      text: 'DocPath SaaS | UX/UI Designer & Graphic Designer (Sept. 2024 - Nov. 2025 | Espana)',
      size: 9.5,
      bold: true,
      gapAfter: 12,
    },
    {
      text: 'Rediseno UI/UX de suite CCM/CLM, Design System en Figma, 5 contratos cerrados en LATAM y plantillas HubSpot.',
      size: 9,
      gapAfter: 15,
      color: [0.28, 0.28, 0.32],
    },
    {
      text: 'Abbagrow Agencia de Marketing Digital | Graphic & Web Designer (Nov. 2023 - Sept. 2024 | Espana)',
      size: 9.5,
      bold: true,
      gapAfter: 12,
    },
    {
      text: 'Webs y landings en WordPress + Elementor Pro, identidades de marca, manuales graficos y performance.',
      size: 9,
      gapAfter: 15,
      color: [0.28, 0.28, 0.32],
    },
    {
      text: 'Bluni Startup | Founding Team Member & UI/Graphic Designer (2022 - 2023 | LATAM Remoto)',
      size: 9.5,
      bold: true,
      gapAfter: 12,
    },
    {
      text: 'Miembro fundador (equity) en equipo de 10 personas; UI de plataforma digital, marca y pitch deck.',
      size: 9,
      gapAfter: 15,
      color: [0.28, 0.28, 0.32],
    },
    {
      text: 'Mannucia-Paez Agencia de Marketing | Graphic Designer (2018 - 2022 | Argentina)',
      size: 9.5,
      bold: true,
      gapAfter: 12,
    },
    {
      text: 'Campanas graficas impresas y digitales, identidades visuales, logotipos y gestion integral.',
      size: 9,
      gapAfter: 15,
      color: [0.28, 0.28, 0.32],
    },
    {
      text: 'Direccion General de Escuelas - Gobierno de Mendoza | Graphic Designer (2014 - 2021 | Argentina)',
      size: 9.5,
      bold: true,
      gapAfter: 12,
    },
    {
      text: 'Comunicacion visual de 7 programas educativos, materiales pedagogicos, editoriales y campanas publicas.',
      size: 9,
      gapAfter: 18,
      color: [0.28, 0.28, 0.32],
    },
    {
      text: 'STACK TECNICO Y FORMACION',
      size: 11,
      bold: true,
      gapAfter: 14,
      color: [0.4, 0.21, 0.52],
    },
    {
      text: 'UI/UX: Figma (Design Systems, Atomic Design & Tokens, Wireframing, Prototyping).',
      size: 9,
      gapAfter: 12,
    },
    {
      text: 'Branding & Graphic: Adobe Creative Suite (Photoshop, Illustrator, InDesign).',
      size: 9,
      gapAfter: 12,
    },
    {
      text: 'Web, Marketing & IA: WordPress + Elementor Pro, HubSpot, Gemini, ChatGPT, Firefly, Agile / Scrum.',
      size: 9,
      gapAfter: 12,
    },
    {
      text: 'Formacion: Tecnicatura Superior en Diseno Grafico (I.S. Manuel Belgrano) | HubSpot Training (2025) | Platzi.',
      size: 9,
      gapAfter: 12,
    },
  ];

  const streamCommands: string[] = [];
  let y = 785;
  const x = 48;

  for (const line of lines) {
    const [r, g, b] = line.color ?? [0.13, 0.13, 0.15];
    const fontKey = line.bold ? '/F2' : '/F1';
    streamCommands.push('BT');
    streamCommands.push(`${r} ${g} ${b} rg`);
    streamCommands.push(`${fontKey} ${line.size} Tf`);
    streamCommands.push(`1 0 0 1 ${x} ${y} Tm`);
    streamCommands.push(`(${sanitizePdfText(line.text)}) Tj`);
    streamCommands.push('ET');
    y -= line.gapAfter;
  }

  const contentStream = streamCommands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Erick_Navarrete_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
