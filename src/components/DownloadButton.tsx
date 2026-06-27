import { createResumePdf } from '../lib/createResumePdf';

export default function DownloadButton() {
  const handleDownload = () => {
    const pdf = createResumePdf();
    pdf.save('MONDYAGU_ABHILASH_Resume.pdf');
  };

  return (
    <button type="button" className="download-button" onClick={handleDownload}>
      Download Resume PDF
    </button>
  );
}
