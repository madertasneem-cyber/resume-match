// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";

// export async function exportResumePdf(
//   elementId: string,
//   filename = "resume.pdf"
// ) {
//   const element = document.getElementById(elementId);

//   if (!element) {
//     throw new Error("Resume element not found");
//   }

//   const canvas = await html2canvas(element, {
//   scale: 2,
//   useCORS: true,
//   ignoreElements: () => false,
// });

//   const imgData = canvas.toDataURL("image/png");

//   const pdf = new jsPDF("p", "mm", "a4");

//   const pageWidth = 210;
//   const pageHeight = 297;

//   const imgWidth = pageWidth;

//   const imgHeight =
//     (canvas.height * imgWidth) /
//     canvas.width;

//   pdf.addImage(
//     imgData,
//     "PNG",
//     0,
//     0,
//     imgWidth,
//     imgHeight
//   );

//   pdf.save(filename);
// }

import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export async function exportResumePdf(
  elementId: string,
  filename = "resume.pdf"
) {
  const element = document.getElementById(elementId);

  if (!element) {
    throw new Error("Resume element not found");
  }

  const dataUrl = await toPng(element, {
    cacheBust: true,
    pixelRatio: 2,
  });

  const pdf = new jsPDF("p", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();

  const imgProps = pdf.getImageProperties(dataUrl);

  const imgHeight =
    (imgProps.height * pageWidth) /
    imgProps.width;

  pdf.addImage(
    dataUrl,
    "PNG",
    0,
    0,
    pageWidth,
    imgHeight
  );

  pdf.save(filename);
}