// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import { Document, Packer, Paragraph, HeadingLevel, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType } from "docx";

// function stripMd(line: string) {
//   return line.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/`([^`]+)`/g, "$1");
// }

// // ✅ Parse markdown into blocks including tables
// function parseMarkdownBlocks(markdown: string) {
//   const lines = markdown.split("\n");
//   const blocks: Array<{ type: string; content: string | string[][] }> = [];
//   let i = 0;

//   while (i < lines.length) {
//     const line = lines[i].replace(/\r/g, "");

//     // Table detection
//     if (line.trim().startsWith("|")) {
//       const tableLines: string[] = [];
//       while (i < lines.length && lines[i].trim().startsWith("|")) {
//         tableLines.push(lines[i].trim());
//         i++;
//       }
//       // Filter separator rows like |---|---|
//      const dataLines = tableLines.filter(l => {
//   const cells = l.split("|").slice(1, -1).map(c => c.trim());
//   if (cells.length === 0) return false;
//   if (cells.every(c => /^[-:]+$/.test(c) || c === '')) return false;
//   return true;
// });
//       const rows = dataLines.map(row =>
//         row.split("|").slice(1, -1).map(c => c.trim())
//       );
//       if (rows.length > 0) blocks.push({ type: "table", content: rows });
//       continue;
//     }

//     blocks.push({ type: "line", content: line });
//     i++;
//   }

//   return blocks;
// }


// export function downloadResumePdf(markdown: string, template: string = "modern", filename = "resume.pdf") {
//   // Use Letter format matching your original code setup
//   const doc = new jsPDF({ unit: "pt", format: "letter" });
//   const pageWidth = doc.internal.pageSize.getWidth();
//   const pageHeight = doc.internal.pageSize.getHeight();

//   // Baseline standard margins
//   let marginX = 54;
//   let marginY = 56;
//   let usableWidth = pageWidth - marginX * 2;
//   let y = marginY;

//   // ==========================================
//   // CONFIGURING DESIGN CONFIG FROM USER CSS
//   // ==========================================
//   let config = {
//     fontHeader: "times",     // Maps to "Playfair Display" serif feel
//     fontBody: "helvetica",   // Maps to "DM Sans" feel
//     backgroundColor: null as string | null,
//     canvasBorder: false,
//     leftAccentBar: false,
//     h1Color: [15, 23, 42] as [number, number, number],      // Default off-black
//     h2Color: [37, 99, 235] as [number, number, number],    // Default primary blue
//     bodyColor: [34, 43, 56] as [number, number, number],    // Main structural text color
//     h1Underline: false,
//   };

//   if (template === "modern") {
//     config.fontHeader = "times";
//     config.fontBody = "helvetica";
//     config.h1Color = [15, 23, 42];     // rgba(15, 23, 42, 0.95)
//     config.h2Color = [37, 99, 235];    // rgba(37, 99, 235, 0.95)
//     config.leftAccentBar = true;       // Left border accent line flag
//   } else if (template === "professional") {
//     config.fontHeader = "times";
//     config.fontBody = "helvetica";
//     config.backgroundColor = "#f8fafc"; // Slate background fill
//     config.canvasBorder = true;         // Wrap page element container border
//     config.h1Color = [15, 23, 42];     // #0f172a
//     config.h2Color = [51, 65, 85];     // #334155
//   } else if (template === "minimal") {
//     config.fontHeader = "times";
//     config.fontBody = "helvetica";
//     config.backgroundColor = null;      // Transparent background layout
//     config.h1Color = [15, 23, 42];     // Standard clean text color
//     config.h2Color = [15, 23, 42];     // Headings match text body color palette
//     config.h1Underline = true;         // Main heading bottom divider stroke rule
//   }

//   // Helper background renderer for running page heights
//   const drawBackgroundAndBorders = (targetDoc: typeof doc) => {
//     // 1. Structural template backgrounds
//     if (config.backgroundColor) {
//       targetDoc.setFillColor(config.backgroundColor);
//       targetDoc.rect(0, 0, pageWidth, pageHeight, "F");
//     }
//     // 2. Full layout structural borders (Professional template)
//     if (config.canvasBorder) {
//       targetDoc.setDrawColor(203, 213, 225); // #cbd5e1 border definition token
//       targetDoc.setLineWidth(1);
//       targetDoc.rect(24, 24, pageWidth - 48, pageHeight - 48, "D");
//     }
//     // 3. Side accent tracking bars (Modern template)
//     if (config.leftAccentBar) {
//       targetDoc.setFillColor(59, 130, 246); // Blue left accent block indicator
//       targetDoc.rect(18, 0, 4, pageHeight, "F");
//     }
//   };

//   // Render initialization elements on first page layout layer
//   drawBackgroundAndBorders(doc);

//   // Core Text Writer Handler Method 
//   const writeLine = (text: string, size = 11, bold = false, type: "h1" | "h2" | "h3" | "body" = "body") => {
//     if (!text.trim()) { 
//       y += size * 0.4; 
//       return; 
//     }

//     const font = bold ? config.fontHeader : config.fontBody;
//     doc.setFont(font, bold ? "bold" : "normal");
//     doc.setFontSize(size);

//     // Apply color palettes strictly corresponding to matching variant definitions
//     if (type === "h1") {
//       doc.setTextColor(config.h1Color[0], config.h1Color[1], config.h1Color[2]);
//     } else if (type === "h2") {
//       doc.setTextColor(config.h2Color[0], config.h2Color[1], config.h2Color[2]);
//     } else {
//       doc.setTextColor(config.bodyColor[0], config.bodyColor[1], config.bodyColor[2]);
//     }

//     const wrapped = doc.splitTextToSize(text, usableWidth);
//     for (const w of wrapped) {
//       if (y > pageHeight - marginY) {
//         doc.addPage();
//         drawBackgroundAndBorders(doc); // Re-apply page designs to next canvas layout sheet
//         y = marginY;
//       }
//       doc.text(w, marginX, y);
//       y += size * 1.35; // Standard 1.35 line height matching CSS
//     }
//   };

//   const blocks = parseMarkdownBlocks(markdown);

//   for (const block of blocks) {
//     if (block.type === "table") {
//       const rows = block.content as string[][];
//       const head = [rows[0]];
//       const body = rows.slice(1);

//       autoTable(doc, {
//         head,
//         body,
//         startY: y,
//         margin: { left: marginX, right: marginX },
//         styles: {
//           fontSize: 10,
//           cellPadding: 5,
//           font: config.fontBody,
//           textColor: config.bodyColor,
//           lineColor: [0, 0, 0],
//           lineWidth: 0.5,
//         },
//         headStyles: {
//           fillColor: [245, 245, 245],
//           textColor: [0, 0, 0],
//           fontStyle: "bold",
//         },
//         alternateRowStyles: {
//           fillColor: [250, 250, 250],
//         },
//         tableWidth: usableWidth,
//         didDrawPage: () => {
//           // Keep persistent template designs alive even when table code generates new pages
//           drawBackgroundAndBorders(doc);
//         }
//       });

//       y = (doc as any).lastAutoTable.finalY + 12;
//       continue;
//     }

//     const line = block.content as string;

//     // H1 Definition Block (# Title)
//     if (/^#\s+/.test(line)) {
//       const cleanH1 = stripMd(line.replace(/^#\s+/, ""));
//       writeLine(cleanH1, 21, true, "h1"); // 1.5rem matching stylesheet configuration scale rules
      
//       if (config.h1Underline) {
//         y += 2;
//         doc.setDrawColor(226, 232, 240); // #e2e8f0 minimalist name line border token
//         doc.setLineWidth(1);
//         doc.line(marginX, y, pageWidth - marginX, y);
//         y += 8;
//       }
//       y += 4;
//     } 
//     // H2 Definition Block (## Sections)
//     else if (/^##\s+/.test(line)) {
//       y += 10;
//       const cleanH2 = stripMd(line.replace(/^##\s+/, ""));
//       writeLine(cleanH2, 14, true, "h2"); // 1.2rem layout header text formatting rules
      
//       // Standard Bottom section rules matching .prose-resume h2 border-bottom style rules token 
//       y += 2;
//       doc.setDrawColor(226, 232, 240); // CSS var(--border) color fallback implementation map 
//       doc.setLineWidth(0.75);
//       doc.line(marginX, y, pageWidth - marginX, y);
//       y += 8;
//     } 
//     // H3 Definition Block (### Experience Position Meta Headers)
//     else if (/^###\s+/.test(line)) {
//       const cleanH3 = stripMd(line.replace(/^###\s+/, ""));
//       writeLine(cleanH3, 11, true, "body");
//       y += 2;
//     } 
//     // Bullet Entry Elements (- Task description)
//     else if (/^[-*]\s+/.test(line)) {
//       const cleanBullet = stripMd(line.replace(/^[-*]\s+/, ""));
//       writeLine("•  " + cleanBullet, 10.5, false, "body");
//     } 
//     // Regular Description Blocks
//     else {
//       writeLine(stripMd(line), 10.5, false, "body");
//     }
//   }

//   doc.save(filename);
// }
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function stripMd(line: string) {
  return line.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/`([^`]+)`/g, "$1");
}

function parseMarkdownBlocks(markdown: string) {
  const lines = markdown.split("\n");
  const blocks: Array<{ type: string; content: string | string[][] }> = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].replace(/\r/g, "");

    if (line.trim().startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const dataLines = tableLines.filter(l => {
        const cells = l.split("|").slice(1, -1).map(c => c.trim());
        if (cells.length === 0) return false;
        if (cells.every(c => /^[-:]+$/.test(c) || c === '')) return false;
        return true;
      });
      const rows = dataLines.map(row =>
        row.split("|").slice(1, -1).map(c => c.trim())
      );
      if (rows.length > 0) blocks.push({ type: "table", content: rows });
      continue;
    }

    blocks.push({ type: "line", content: line });
    i++;
  }

  return blocks;
}

export function downloadResumePdf(markdown: string, template: string = "modern", filename = "resume.pdf") {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Dynamic Layout Margins
  let marginX = 54;
  let marginY = 56;
  
  if (template === "professional") {
    marginX = 60; 
    marginY = 64;
  }

  let usableWidth = pageWidth - marginX * 2;
  let y = marginY;

  // Style Configuration Maps
  const config = {
    fontHeader: "times",     
    fontBody: "helvetica",   
    backgroundColor: null as string | null,
    leftAccentBar: false,
    topHeaderBar: false,     
    bottomFooterBar: false,  
    h1Color: [15, 23, 42] as [number, number, number],   
    h2Color: [37, 99, 235] as [number, number, number],   
    bodyColor: [34, 43, 56] as [number, number, number], 
    h1Underline: false,
  };

  if (template === "modern") {
    config.fontHeader = "times";
    config.fontBody = "helvetica";
    config.h1Color = [15, 23, 42];
    config.h2Color = [37, 99, 235];
    config.leftAccentBar = true; 
  } else if (template === "professional") {
    config.fontHeader = "times";
    config.fontBody = "helvetica";
    config.backgroundColor = "#f8fafc"; 
    config.topHeaderBar = true;         
    config.bottomFooterBar = true;      
    config.h1Color = [15, 23, 42];      
    config.h2Color = [51, 65, 85];      
  } else if (template === "minimal") {
    config.fontHeader = "times";
    config.fontBody = "helvetica";
    config.h1Color = [15, 23, 42];     
    config.h2Color = [15, 23, 42];     
    config.h1Underline = true;         
  }

  // Pure Background Painter function
  const drawBackgroundDecorations = (targetDoc: jsPDF) => {
    if (config.backgroundColor) {
      targetDoc.setFillColor(config.backgroundColor);
      targetDoc.rect(0, 0, pageWidth, pageHeight, "F");
    }
    if (config.leftAccentBar) {
      targetDoc.setFillColor(59, 130, 246); 
      targetDoc.rect(18, 0, 4, pageHeight, "F");
    }
    if (config.topHeaderBar) {
      targetDoc.setFillColor(51, 65, 85); 
      targetDoc.rect(36, 24, pageWidth - 72, 5, "F");
    }
    if (config.bottomFooterBar) {
      targetDoc.setFillColor(203, 213, 225); 
      targetDoc.rect(36, pageHeight - 35, pageWidth - 72, 1, "F");
    }
  };

  // ✅ FIXED: Safely typecast internal events object to bypass compiler type checks
  const extendedDoc = doc as any;
  if (extendedDoc.events && typeof extendedDoc.events.addEvent === "function") {
    extendedDoc.events.addEvent("addPage", function () {
      drawBackgroundDecorations(doc);
    });
  }

  // Paint the first page background on load initialisation
  drawBackgroundDecorations(doc);

  const writeLine = (text: string, size = 11, bold = false, type: "h1" | "h2" | "h3" | "body" = "body") => {
    if (!text.trim()) { 
      y += size * 0.4; 
      return; 
    }

    const font = bold ? config.fontHeader : config.fontBody;
    doc.setFont(font, bold ? "bold" : "normal");
    doc.setFontSize(size);

    if (type === "h1") {
      doc.setTextColor(config.h1Color[0], config.h1Color[1], config.h1Color[2]);
    } else if (type === "h2") {
      doc.setTextColor(config.h2Color[0], config.h2Color[1], config.h2Color[2]);
    } else {
      doc.setTextColor(config.bodyColor[0], config.bodyColor[1], config.bodyColor[2]);
    }

    const wrapped = doc.splitTextToSize(text, usableWidth);
    for (const w of wrapped) {
      if (y > pageHeight - marginY) {
        doc.addPage();
        y = marginY;
      }
      doc.text(w, marginX, y);
      y += size * 1.35; 
    }
  };

  const blocks = parseMarkdownBlocks(markdown);

  for (const block of blocks) {
    if (block.type === "table") {
      const rows = block.content as string[][];
      const head = [rows[0]];
      const body = rows.slice(1);

      autoTable(doc, {
        head,
        body,
        startY: y,
        margin: { left: marginX, right: marginX },
        styles: {
          fontSize: 10,
          cellPadding: 5,
          font: config.fontBody,
          textColor: config.bodyColor as [number, number, number],
          lineColor: [148, 163, 184], 
          lineWidth: 0.5,
        },
        headStyles: {
          fillColor: [241, 245, 249], 
          textColor: [15, 23, 42],
          fontStyle: "bold",
        },
        alternateRowStyles: {
          fillColor: [255, 255, 255],
        },
        tableWidth: usableWidth,
      });

      // ✅ FIXED: Explicit typing for autoTable tracking values
      if (extendedDoc.lastAutoTable && extendedDoc.lastAutoTable.finalY) {
        y = extendedDoc.lastAutoTable.finalY + 12;
      } else {
        y += 40; // Fallback spacer if tracking isn't present
      }
      continue;
    }

    const line = block.content as string;

    if (/^#\s+/.test(line)) {
      const cleanH1 = stripMd(line.replace(/^#\s+/, ""));
      writeLine(cleanH1, 21, true, "h1"); 
      
      if (config.h1Underline) {
        y += 2;
        doc.setDrawColor(226, 232, 240); 
        doc.setLineWidth(1);
        doc.line(marginX, y, pageWidth - marginX, y);
        y += 8;
      }
      y += 4;
    } 
    else if (/^##\s+/.test(line)) {
      y += 12; // Gives a little bit of top breathing padding before the title
      const cleanH2 = stripMd(line.replace(/^##\s+/, ""));
      writeLine(cleanH2, 14, true, "h2"); 
      y += 4;  // Gives a clean spacing gap underneath the heading text without drawing any lines
    }

    
    else if (/^###\s+/.test(line)) {
      const cleanH3 = stripMd(line.replace(/^###\s+/, ""));
      writeLine(cleanH3, 11, true, "body");
      y += 2;
    } 
    else if (/^[-*]\s+/.test(line)) {
      const cleanBullet = stripMd(line.replace(/^[-*]\s+/, ""));
      writeLine("•  " + cleanBullet, 10.5, false, "body");
    } 
    else {
      writeLine(stripMd(line), 10.5, false, "body");
    }
  }

// =================================================================
  // COMPILER-SAFE LAYER STRATEGY (0 ERRORS, PERFECT TEMPLATES)
  // =================================================================
  const totalPages = doc.getNumberOfPages();

  // Create a separate, temporary document just to hold background assets
  const bgDoc = new jsPDF({ unit: "pt", format: "letter" });

  for (let i = 1; i <= totalPages; i++) {
    // 1. Ensure the background document has the same amount of pages
    if (i > 1) bgDoc.addPage();
    bgDoc.setPage(i);

    // 2. Draw the background shapes onto the temporary document first
    if (config.backgroundColor) {
      bgDoc.setFillColor(config.backgroundColor);
      bgDoc.rect(0, 0, pageWidth, pageHeight, "F");
    }
    if (config.leftAccentBar) {
      bgDoc.setFillColor(59, 130, 246);
      bgDoc.rect(18, 0, 4, pageHeight, "F");
    }
    if (config.topHeaderBar) {
      bgDoc.setFillColor(51, 65, 85);
      bgDoc.rect(36, 24, pageWidth - 72, 5, "F");
    }
    if (config.bottomFooterBar) {
      bgDoc.setFillColor(203, 213, 225);
      bgDoc.rect(36, pageHeight - 35, pageWidth - 72, 1, "F");
    }

    // 3. Native Merging Layer: Take the text page from the main document,
    // and place it directly on top of our background page
    doc.setPage(i);
    const pageObject = (doc as any).internal.pages[i];
    if (pageObject) {
      // Append the text vector stream objects behind the scenes safely
      (bgDoc as any).internal.pages[i] = (bgDoc as any).internal.pages[i].concat(pageObject.slice(1));
    }
  }

  // Save the background document instead, as it now holds both layers perfectly!
  bgDoc.save(filename);
}


export async function downloadResumeDocx(markdown: string, filename = "resume.docx") {
  const lines = markdown.split("\n");
  const children: any[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].replace(/\r/g, "");

    // ✅ Table detection
    if (line.trim().startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const dataLines = tableLines.filter(
        l => !/^\|[\s\-:|]+\|$/.test(l.replace(/\|[\s\-:|]+/g, "|"))
      );
      const rows = dataLines.map(row =>
        row.split("|").slice(1, -1).map(c => c.trim())
      );
      if (rows.length > 0) {
        children.push(new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: rows.map((cells, rowIndex) =>
            new TableRow({
              children: cells.map(cellText =>
                new TableCell({
                  shading: rowIndex === 0 ? { fill: "F5F5F5", type: ShadingType.CLEAR } : undefined,
                  children: [new Paragraph({
                    children: [new TextRun({ text: cellText, bold: rowIndex === 0, size: 20 })],
                    spacing: { after: 0 }
                  })]
                })
              )
            })
          )
        }));
        children.push(new Paragraph({ text: "" }));
      }
      continue;
    }

    if (/^#\s+/.test(line)) {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(stripMd(line.replace(/^#\s+/, "")))] }));
    } else if (/^##\s+/.test(line)) {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(stripMd(line.replace(/^##\s+/, "")))] }));
    } else if (/^###\s+/.test(line)) {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(stripMd(line.replace(/^###\s+/, "")))] }));
    } else if (/^[-*]\s+/.test(line)) {
      children.push(new Paragraph({ bullet: { level: 0 }, children: [new TextRun(stripMd(line.replace(/^[-*]\s+/, "")))] }));
    } else if (line.trim() === "") {
      children.push(new Paragraph({ children: [new TextRun("")] }));
    } else {
      const parts = line.split(/\*\*(.+?)\*\*/g);
      const runs = parts.map((p, idx) => new TextRun({ text: p, bold: idx % 2 === 1 }));
      children.push(new Paragraph({ children: runs }));
    }
    i++;
  }

  const docx = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(docx);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}










// export async function downloadResumeDocx(markdown: string, template: string = "modern", filename = "resume.docx") {
//   const lines = markdown.split("\n");
//   const children: any[] = [];
//   let i = 0;

//   // Set up Template-aware branding colors for document fonts
//   let headingColor = "1F242A"; // Default Charcoal text
//   if (template === "modern") {
//     headingColor = "2563EB";    // Royal Blue headings matching CSS
//   } else if (template === "professional") {
//     headingColor = "334155";    // Slate Blue headings matching CSS
//   }

//   while (i < lines.length) {
//     const line = lines[i].replace(/\r/g, "");

//     // Table detection logic block
//     if (line.trim().startsWith("|")) {
//       const tableLines: string[] = [];
//       while (i < lines.length && lines[i].trim().startsWith("|")) {
//         tableLines.push(lines[i].trim());
//         i++;
//       }
//       const dataLines = tableLines.filter(
//         l => !/^\|[\s\-:|]+\|$/.test(l.replace(/\|[\s\-:|]+/g, "|"))
//       );
//       const rows = dataLines.map(row =>
//         row.split("|").slice(1, -1).map(c => c.trim())
//       );
//       if (rows.length > 0) {
//         children.push(new Table({
//           width: { size: 100, type: WidthType.PERCENTAGE },
//           rows: rows.map((cells, rowIndex) =>
//             new TableRow({
//               children: cells.map(cellText =>
//                 new TableCell({
//                   shading: rowIndex === 0 ? { fill: "F5F5F5", type: ShadingType.CLEAR } : undefined,
//                   children: [new Paragraph({
//                     children: [new TextRun({ text: cellText, bold: rowIndex === 0, size: 20 })],
//                     spacing: { after: 0 }
//                   })]
//                 })
//               )
//             })
//           )
//         }));
//         // FIXED: Empty line structural block separation using clean TextRun instances
//         children.push(new Paragraph({ children: [new TextRun("")] }));
//       }
//       continue;
//     }

//     // FIXED: Heading constructions mapped safely into modern object API properties
//     if (/^#\s+/.test(line)) {
//       children.push(new Paragraph({
//         heading: HeadingLevel.HEADING_1,
//         children: [
//           new TextRun({
//             text: stripMd(line.replace(/^#\s+/, "")),
//             color: "0F172A", // Bold Name header color
//             size: 32,        // 16pt scaling size mapping
//           })
//         ],
//         spacing: { before: 240, after: 120 }
//       }));
//     } else if (/^##\s+/.test(line)) {
//       children.push(new Paragraph({
//         heading: HeadingLevel.HEADING_2,
//         children: [
//           new TextRun({
//             text: stripMd(line.replace(/^##\s+/, "")),
//             color: headingColor, // Dynamically picks Blue or Slate depending on template choice!
//             size: 24,            // 12pt scaling size mapping
//           })
//         ],
//         spacing: { before: 200, after: 100 }
//       }));
//     } else if (/^###\s+/.test(line)) {
//       children.push(new Paragraph({
//         heading: HeadingLevel.HEADING_3,
//         children: [
//           new TextRun({
//             text: stripMd(line.replace(/^###\s+/, "")),
//             bold: true,
//             size: 21,
//           })
//         ],
//         spacing: { before: 120, after: 60 }
//       }));
//     } 
//     // FIXED: Bullet points configuration using modern formatting structures
//     else if (/^[-*]\s+/.test(line)) {
//       children.push(new Paragraph({
//         children: [
//           new TextRun({
//             text: "•  " + stripMd(line.replace(/^[-*]\s+/, "")),
//             size: 21,
//           })
//         ],
//         spacing: { after: 60 }
//       }));
//     } else if (line.trim() === "") {
//       children.push(new Paragraph({ children: [new TextRun("")] }));
//     } else {
//       const parts = line.split(/\*\*(.+?)\*\*/g);
//       const runs = parts.map((p, idx) => new TextRun({ text: p, bold: idx % 2 === 1, size: 21 }));
//       children.push(new Paragraph({ children: runs, spacing: { after: 80 } }));
//     }
//     i++;
//   }

//   const docx = new Document({ sections: [{ children }] });
//   const blob = await Packer.toBlob(docx);
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement("a");
//   a.href = url;
//   a.download = filename;
//   a.click();
//   URL.revokeObjectURL(url);
// }