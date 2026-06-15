// // const mammoth = require('mammoth');
// // const fs = require('fs');

// // async function extractText(filePath, mimetype) {
// //   const buffer = fs.readFileSync(filePath);

// //   if (mimetype === 'application/pdf') {
// //     try {
// //       // Fix for "pdfParse is not a function" error
// //       const pdfParse = require('pdf-parse/lib/pdf-parse.js');
// //       const data = await pdfParse(buffer);
// //       if (!data.text || data.text.trim().length < 50) {
// //         throw new Error('Could not extract text from this PDF. Please use a text-based PDF.');
// //       }
// //       return data.text;
// //     } catch (e) {
// //       throw new Error('PDF parsing failed: ' + e.message);
// //     }
// //   }

// //   if (mimetype.includes('wordprocessingml')) {
// //     const result = await mammoth.extractRawText({ buffer });
// //     return result.value;
// //   }

// //   throw new Error('Unsupported file type');
// // }

// // function deleteFile(filePath) {
// //   try {
// //     fs.unlinkSync(filePath);
// //   } catch (e) {
// //     console.error('Could not delete temp file:', filePath);
// //   }
// // }

// // module.exports = { extractText, deleteFile };
// const mammoth = require('mammoth');
// const fs = require('fs');
// const PDFParser = require('pdf2json');

// async function extractTextFromPDF(filePath) {
//   return new Promise((resolve, reject) => {
//     const pdfParser = new PDFParser();

//     pdfParser.on('pdfParser_dataError', (err) => {
//       reject(new Error('PDF parsing failed: ' + err.parserError));
//     });

//     pdfParser.on('pdfParser_dataReady', (pdfData) => {
//       try {
//         let text = '';
//         const pages = pdfData.Pages || [];
//         for (const page of pages) {
//           const texts = page.Texts || [];
//           for (const t of texts) {
//             for (const r of t.R || []) {
//               text += decodeURIComponent(r.T) + ' ';
//             }
//           }
//           text += '\n\n';
//         }
//         resolve(text.trim());
//       } catch (e) {
//         reject(new Error('Failed to read PDF content'));
//       }
//     });

//     pdfParser.loadPDF(filePath);
//   });
// }

// async function extractText(filePath, mimetype) {
//   if (mimetype === 'application/pdf') {
//     const text = await extractTextFromPDF(filePath);
//     if (!text || text.length < 50) {
//       throw new Error(
//         'Could not extract text from this PDF. Please use a text-based PDF, not a scanned image.'
//       );
//     }
//     return text;
//   }

//   if (mimetype.includes('wordprocessingml')) {
//     const buffer = fs.readFileSync(filePath);
//     const result = await mammoth.extractRawText({ buffer });
//     return result.value;
//   }

//   throw new Error('Unsupported file type');
// }

// function deleteFile(filePath) {
//   try {
//     fs.unlinkSync(filePath);
//   } catch (e) {
//     console.error('Could not delete temp file:', filePath);
//   }
// }

// module.exports = { extractText, deleteFile };
const mammoth = require('mammoth');
const fs = require('fs');

async function extractTextFromPDF(filePath) {
  return new Promise((resolve, reject) => {
    const { PdfReader } = require('pdfreader');
    const reader = new PdfReader();
    let text = '';
    let lastY = null;

    reader.parseFileItems(filePath, (err, item) => {
      if (err) {
        reject(new Error('PDF read error: ' + err.message));
        return;
      }

      if (!item) {
        resolve(text.trim());
        return;
      }

      if (item.text) {
        if (lastY !== null && item.y !== lastY) {
          text += '\n';
        }
        text += item.text + ' ';
        lastY = item.y;
      }
    });
  });
}

async function extractHtmlFromDocx(filePath) {
  const result = await mammoth.convertToHtml(
    { path: filePath },
    {
      includeDefaultStyleMap: true,
      convertImage: mammoth.images.inline(() => Promise.resolve({ src: '' })),
    },
  );

  return result.value;
}

async function extractText(filePath, mimetype) {
  if (mimetype === 'application/pdf') {
    const text = await extractTextFromPDF(filePath);
    if (!text || text.length < 50) {
      throw new Error(
        'Could not extract text from this PDF. Please use a text-based PDF, not a scanned image.',
      );
    }
    return text;
  }

  if (mimetype.includes('wordprocessingml')) {
    return await extractHtmlFromDocx(filePath);
  }

  if (mimetype === 'text/plain') {
    return fs.readFileSync(filePath, 'utf-8');
  }

  throw new Error('Unsupported file type');
}

function deleteFile(filePath) {
  try {
    fs.unlinkSync(filePath);
  } catch (e) {
    console.error('Could not delete temp file:', filePath);
  }
}

module.exports = { extractText, deleteFile };