import { useState, useCallback } from 'react';

export function usePDF() {
  const [isExporting, setIsExporting] = useState(false);

  const exportPDF = useCallback(async (printRef, fileName = 'Resume.pdf') => {
    const element = printRef?.current;
    if (!element) {
      alert('Preview not ready. Please try again.');
      return;
    }

    setIsExporting(true);

    try {
      const { default: html2canvas } = await import('html2canvas');
      const { default: jsPDF } = await import('jspdf');

      // Capture the hidden full-size off-screen element (no transform, no clipping)
      const canvas = await html2canvas(element, {
        scale: 1.5,                    // 1.5× — sharp enough, much lighter than 2×
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: 794,
        height: element.scrollHeight,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 794,
      });

      // Use JPEG at 92% quality — roughly 5–8× smaller than PNG, still crisp
      const imgData = canvas.toDataURL('image/jpeg', 0.92);

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth  = pdf.internal.pageSize.getWidth();  // 210 mm
      const pdfHeight = pdf.internal.pageSize.getHeight(); // 297 mm

      // px → mm conversion (794px = 210mm)
      const pxToMm        = pdfWidth / 794;
      const imgWidthMm    = pdfWidth;
      const imgHeightMm   = (canvas.height / 1.5) * pxToMm; // undo scale factor

      if (imgHeightMm <= pdfHeight) {
        // Single page — fits perfectly
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidthMm, imgHeightMm);
      } else {
        // Multi-page — slice across pages
        let yRendered = 0;
        while (yRendered < imgHeightMm) {
          const sliceH = Math.min(pdfHeight, imgHeightMm - yRendered);
          pdf.addImage(imgData, 'JPEG', 0, -yRendered, imgWidthMm, imgHeightMm);
          yRendered += pdfHeight;
          if (yRendered < imgHeightMm) pdf.addPage();
        }
      }

      // ── Use explicit blob download instead of pdf.save() ──────────────
      // This forces the browser to use our filename (fixes UUID download name bug)
      const blob   = pdf.output('blob');
      const url    = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href     = url;
      anchor.download = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      // Clean up blob URL after a short delay
      setTimeout(() => URL.revokeObjectURL(url), 5000);

    } catch (err) {
      console.error('PDF export error:', err);
      alert(`PDF export failed: ${err.message}`);
    } finally {
      setIsExporting(false);
    }
  }, []);

  return { isExporting, exportPDF };
}
