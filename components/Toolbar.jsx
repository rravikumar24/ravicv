'use client';
import ThemeToggle from './ThemeToggle';
import html2canvas from 'html2canvas';

export default function Toolbar() {

  // Export as Image (PNG)
  const exportAsImage = async () => {
    const el = document.getElementById('resume-root');
    if (!el) return alert('Resume element not found');

    try {
      const canvas = await html2canvas(el, { scale: 2, useCORS: true });
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'Ravi_Kumar_Resume.png';
      a.click();
    } catch (e) {
      console.error(e);
      alert('Failed to export image');
    }
  };

  // Export as PDF (Print mode — perfect page breaks)
  const exportAsPDF = () => {
    window.print();
  };

  return (
    <div className="w-full bg-white dark:bg-gray-800 shadow-sm py-3 sticky top-0 z-50 no-print">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={exportAsPDF}
            className="px-3 py-2 bg-blue-600 text-white rounded-md"
          >
            Download PDF
          </button>

          <button
            onClick={exportAsImage}
            className="px-3 py-2 border rounded-md"
          >
            Export Image
          </button>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
