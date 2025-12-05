import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export const exportToPDF = async (elementId, fileName = "document.pdf") => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`❌ Element with ID "${elementId}" not found`);
    return;
  }

  const canvas = await html2canvas(element, {
    scale: 2, // quality
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "pt", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = canvas.width;
  const imgHeight = canvas.height;

  // Scale to fit width
  const scaledImageHeight = (imgHeight * pdfWidth) / imgWidth;

  let heightLeft = scaledImageHeight;
  let position = 0;

  // First page
  pdf.addImage(imgData, "PNG", 0, position, pdfWidth, scaledImageHeight);
  heightLeft -= pdfHeight;

  // Additional pages
  while (heightLeft > 0) {
    position = heightLeft - scaledImageHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, pdfWidth, scaledImageHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(fileName);
  console.log("📄 MULTI-PAGE PDF GENERATED ✔");
};

// ⭐ NEW FUNCTION FOR PNG EXPORT
export const exportToPNG = async (elementId, filename = "certificate.png") => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const canvas = await html2canvas(element, {
    backgroundColor: "#ffffff",
    scale: 2,
    useCORS: true,
  });

  const img = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = img;
  link.download = filename;
  link.click();
};
