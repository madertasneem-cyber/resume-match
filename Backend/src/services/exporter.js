// const { Document, Paragraph, TextRun, HeadingLevel, Packer } = require('docx');

// function markdownToDocx(markdownText) {
//   const lines = markdownText.split('\n');
//   const children = [];

//   for (const line of lines) {
//     if (!line.trim()) {
//       children.push(new Paragraph({ text: '' }));
//       continue;
//     }
//     if (line.startsWith('# ')) {
//       children.push(new Paragraph({
//         text: line.replace('# ', ''),
//         heading: HeadingLevel.HEADING_1
//       }));
//     } else if (line.startsWith('## ')) {
//       children.push(new Paragraph({
//         text: line.replace('## ', ''),
//         heading: HeadingLevel.HEADING_2
//       }));
//     } else if (line.startsWith('- ') || line.startsWith('* ')) {
//       children.push(new Paragraph({
//         text: line.replace(/^[-*] /, ''),
//         bullet: { level: 0 }
//       }));
//     } else {
//       children.push(new Paragraph({ text: line }));
//     }
//   }

//   const doc = new Document({ sections: [{ children }] });
//   return Packer.toBuffer(doc);
// }

// module.exports = { markdownToDocx };


// const { 
//   Document, 
//   Paragraph, 
//   TextRun, 
//   HeadingLevel, 
//   Packer,
//   BorderStyle,
//   AlignmentType
// } = require('docx');

// function markdownToDocx(markdownText) {
//   const lines = markdownText.split('\n');
//   const children = [];

//   for (const line of lines) {

//     // Empty line
//     if (!line.trim()) {
//       children.push(new Paragraph({ text: '' }));
//       continue;
//     }

//     // H1 — Candidate Name
//     if (line.startsWith('# ')) {
//       children.push(new Paragraph({
//         alignment: AlignmentType.CENTER,
//         children: [
//           new TextRun({
//             text: line.replace('# ', '').trim(),
//             bold: true,
//             size: 36,
//             color: '1a1a1a',
//           })
//         ]
//       }));
//       continue;
//     }

//     // H2 — Section Headers
//     if (line.startsWith('## ')) {
//       // Add divider line before each section
//       children.push(new Paragraph({
//         border: {
//           bottom: {
//             color: '2c5282',
//             style: BorderStyle.SINGLE,
//             size: 6,
//           }
//         },
//         children: [
//           new TextRun({
//             text: line.replace('## ', '').trim().toUpperCase(),
//             bold: true,
//             size: 24,
//             color: '2c5282',
//           })
//         ],
//         spacing: { before: 240, after: 80 }
//       }));
//       continue;
//     }

//     // H3 — Job Title / Subheading
//     if (line.startsWith('### ')) {
//       children.push(new Paragraph({
//         children: [
//           new TextRun({
//             text: line.replace('### ', '').trim(),
//             bold: true,
//             size: 22,
//             color: '1a1a1a',
//           })
//         ],
//         spacing: { before: 120, after: 40 }
//       }));
//       continue;
//     }

//     // Horizontal rule --- becomes a visual divider
//     if (line.trim() === '---') {
//       children.push(new Paragraph({
//         border: {
//           bottom: {
//             color: 'e2e8f0',
//             style: BorderStyle.SINGLE,
//             size: 2,
//           }
//         },
//         text: '',
//         spacing: { before: 80, after: 80 }
//       }));
//       continue;
//     }

//     // Bullet points
//     if (line.startsWith('- ') || line.startsWith('* ')) {
//       const text = line.replace(/^[-*] /, '').trim();
//       children.push(new Paragraph({
//         bullet: { level: 0 },
//         children: [parseBoldText(text)].flat(),
//         spacing: { after: 40 }
//       }));
//       continue;
//     }

//     // Bold line (standalone like **Company | Date**)
//     if (line.startsWith('**') && line.endsWith('**')) {
//       children.push(new Paragraph({
//         children: [
//           new TextRun({
//             text: line.replace(/\*\*/g, '').trim(),
//             bold: true,
//             size: 20,
//           })
//         ],
//         spacing: { after: 40 }
//       }));
//       continue;
//     }

//     // Regular paragraph — handle inline bold
//     children.push(new Paragraph({
//       children: parseBoldText(line),
//       spacing: { after: 40 }
//     }));
//   }

//   const doc = new Document({
//     styles: {
//       default: {
//         document: {
//           run: {
//             font: 'Calibri',
//             size: 20, // 10pt
//           }
//         }
//       }
//     },
//     sections: [{
//       properties: {
//         page: {
//           margin: {
//             top: 720,    // 0.5 inch
//             bottom: 720,
//             left: 900,   // 0.625 inch
//             right: 900,
//           }
//         }
//       },
//       children
//     }]
//   });

//   return Packer.toBuffer(doc);
// }

// // Handle inline **bold** text in a line
// function parseBoldText(text) {
//   const parts = text.split(/(\*\*.*?\*\*)/g);
//   return parts.map(part => {
//     if (part.startsWith('**') && part.endsWith('**')) {
//       return new TextRun({
//         text: part.replace(/\*\*/g, ''),
//         bold: true,
//         size: 20,
//       });
//     }
//     return new TextRun({
//       text: part,
//       size: 20,
//     });
//   });
// }

// module.exports = { markdownToDocx };


const { 
  Document, 
  Paragraph, 
  TextRun, 
  HeadingLevel, 
  Packer,
  BorderStyle,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  ShadingType,
} = require('docx');

function markdownToDocx(markdownText) {
  const lines = markdownText.split('\n');
  const children = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].replace(/\r/g, '');

    // ✅ TABLE DETECTION — if line starts with |
    if (line.trim().startsWith('|')) {
      const tableLines = [];

      // Collect all consecutive table lines
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }

     // Filter out separator lines and rows where all cells are dashes or empty
const dataLines = tableLines.filter(l => {
  const stripped = l.replace(/\s/g, '');
  if (/^\|[-:|]+(\|[-:|]+)+\|$/.test(stripped)) return false;
  const cells = l.split('|').slice(1, -1).map(c => c.trim());
  if (cells.length === 0) return false;
  if (cells.every(c => /^-+$/.test(c) || c === '' || c === '---' || /^-+$/.test(c.replace(/\s/g, '')))) return false;
  return true;
});

      if (dataLines.length > 0) {
        const tableRows = dataLines.map((rowLine, rowIndex) => {
          // Split by | and remove empty first/last
          const cells = rowLine
            .split('|')
            .slice(1, -1)
            .map(c => c.trim());

          return new TableRow({
            children: cells.map(cellText =>
              new TableCell({
                shading: rowIndex === 0 ? {
                  fill: 'F5F5F5',
                  type: ShadingType.CLEAR,
                } : undefined,
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: cellText,
                        bold: rowIndex === 0, // ✅ header row bold
                        size: 20,
                      })
                    ],
                    spacing: { after: 0 }
                  })
                ],
              })
            ),
          });
        });

        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: tableRows,
          })
        );

        // Add spacing after table
        children.push(new Paragraph({ text: '', spacing: { after: 120 } }));
      }

      continue; // skip i++ at bottom
    }

    // Empty line
    if (!line.trim()) {
      children.push(new Paragraph({ text: '' }));
      i++;
      continue;
    }

    // H1 — Candidate Name
    if (line.startsWith('# ')) {
      children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: line.replace('# ', '').trim(),
            bold: true,
            size: 36,
            color: '1a1a1a',
          })
        ]
      }));
      i++;
      continue;
    }

    // H2 — Section Headers
    if (line.startsWith('## ')) {
      children.push(new Paragraph({
        border: {
          bottom: {
            color: '2c5282',
            style: BorderStyle.SINGLE,
            size: 6,
          }
        },
        children: [
          new TextRun({
            text: line.replace('## ', '').trim().toUpperCase(),
            bold: true,
            size: 24,
            color: '2c5282',
          })
        ],
        spacing: { before: 240, after: 80 }
      }));
      i++;
      continue;
    }

    // H3 — Job Title / Subheading
    if (line.startsWith('### ')) {
      children.push(new Paragraph({
        children: [
          new TextRun({
            text: line.replace('### ', '').trim(),
            bold: true,
            size: 22,
            color: '1a1a1a',
          })
        ],
        spacing: { before: 120, after: 40 }
      }));
      i++;
      continue;
    }

    // Horizontal rule
    if (line.trim() === '---') {
      children.push(new Paragraph({
        border: {
          bottom: {
            color: 'e2e8f0',
            style: BorderStyle.SINGLE,
            size: 2,
          }
        },
        text: '',
        spacing: { before: 80, after: 80 }
      }));
      i++;
      continue;
    }

    // Bullet points
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const text = line.replace(/^[-*] /, '').trim();
      children.push(new Paragraph({
        bullet: { level: 0 },
        children: [parseBoldText(text)].flat(),
        spacing: { after: 40 }
      }));
      i++;
      continue;
    }

    // Bold standalone line
    if (line.startsWith('**') && line.endsWith('**')) {
      children.push(new Paragraph({
        children: [
          new TextRun({
            text: line.replace(/\*\*/g, '').trim(),
            bold: true,
            size: 20,
          })
        ],
        spacing: { after: 40 }
      }));
      i++;
      continue;
    }

    // Regular paragraph
    children.push(new Paragraph({
      children: parseBoldText(line),
      spacing: { after: 40 }
    }));
    i++;
  }

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Calibri',
            size: 20,
          }
        }
      }
    },
    sections: [{
      properties: {
        page: {
          margin: {
            top: 720,
            bottom: 720,
            left: 900,
            right: 900,
          }
        }
      },
      children
    }]
  });

  return Packer.toBuffer(doc);
}

function parseBoldText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map(part => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return new TextRun({
        text: part.replace(/\*\*/g, ''),
        bold: true,
        size: 20,
      });
    }
    return new TextRun({
      text: part,
      size: 20,
    });
  });
}

module.exports = { markdownToDocx };