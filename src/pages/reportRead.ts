// Reads the file inside the browser. The file itself is never uploaded or stored.
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

export async function readReport(file: File, hindi: boolean, progress: (s: string) => void): Promise<string> {
  let worker: import('tesseract.js').Worker | null = null;
  const ocr = async (image: File | HTMLCanvasElement) => {
    if (!worker) {
      progress('Loading the text reader (first time needs internet)…');
      const { createWorker } = await import('tesseract.js');
      worker = await createWorker(hindi ? ['eng', 'hin'] : 'eng');
    }
    return (await worker.recognize(image)).data.text;
  };
  try {
    if (file.type.startsWith('image/')) { const t = await ocr(file); return t; }
    const pdf = await import('pdfjs-dist/legacy/build/pdf.mjs');
    pdf.GlobalWorkerOptions.workerSrc = workerUrl;
    const task = pdf.getDocument({ data: await file.arrayBuffer() });
    const doc = await task.promise;
    const pages: string[] = [];
    try {
      for (let n = 1; n <= Math.min(doc.numPages, 5); n++) {
        progress(`Reading page ${n}…`);
        const page = await doc.getPage(n);
        // Join text pieces that sit on the same line.
        const lines = new Map<number, { x: number; s: string }[]>();
        for (const item of (await page.getTextContent()).items as { str: string; transform: number[] }[]) {
          if (!item.str?.trim()) continue;
          const y = Math.round(item.transform[5] / 4);
          lines.set(y, [...(lines.get(y) || []), { x: item.transform[4], s: item.str }]);
        }
        let text = [...lines].sort((a, b) => b[0] - a[0]).map(([, l]) => l.sort((a, b) => a.x - b.x).map((p) => p.s).join(' ')).join('\n');
        if (text.length < 40) { // scanned page
          const viewport = page.getViewport({ scale: 2 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width; canvas.height = viewport.height;
          await page.render({ canvas, canvasContext: canvas.getContext('2d')!, viewport }).promise;
          text = await ocr(canvas);
        }
        pages.push(text);
      }
    } finally { await task.destroy(); }
    return pages.join('\n');
  } finally { await (worker as import('tesseract.js').Worker | null)?.terminate(); }
}
