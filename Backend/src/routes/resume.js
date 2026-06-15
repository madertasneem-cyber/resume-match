// const express = require('express');
// const router = express.Router();
// const upload = require('../middleware/upload');
// const { extractText, deleteFile } = require('../services/parser');
// const { generateResume } = require('../services/gemini');
// const { markdownToDocx } = require('../services/exporter');

// router.post('/generate', upload.fields([
//   { name: 'resume', maxCount: 1 },
//   { name: 'jobDescFile', maxCount: 1 }
// ]), async (req, res) => {

//   const resumeFile = req.files?.resume?.[0];
//   const jdFile = req.files?.jobDescFile?.[0];
//   const jdText = req.body?.jobDescText;

//   if (!resumeFile) {
//     return res.status(400).json({ error: 'Resume file is required' });
//   }
//   if (!jdFile && !jdText) {
//     return res.status(400).json({ error: 'Job description is required' });
//   }

//   try {
//     const resumeText = await extractText(resumeFile.path, resumeFile.mimetype);

//     const jobDescriptionText = jdFile
//       ? await extractText(jdFile.path, jdFile.mimetype)
//       : jdText;

//     const generatedMarkdown = await generateResume(resumeText, jobDescriptionText);

//     res.json({ success: true, resume: generatedMarkdown });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message || 'Something went wrong' });

//   } finally {
//     if (resumeFile) deleteFile(resumeFile.path);
//     if (jdFile) deleteFile(jdFile.path);
//   }
// });

// router.post('/download/docx', async (req, res) => {
//   const { resume } = req.body;
//   if (!resume) return res.status(400).json({ error: 'No resume content' });

//   try {
//     const buffer = await markdownToDocx(resume);
//     res.setHeader('Content-Disposition', 'attachment; filename="optimized-resume.docx"');
//     res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
//     res.send(buffer);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to generate DOCX' });
//   }
// });

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const upload = require('../middleware/upload');
// const authenticate = require('../middleware/authenticate');
// const { extractText, deleteFile } = require('../services/parser');
// const { generateResume } = require('../services/gemini');
// const { markdownToDocx } = require('../services/exporter');
// const pool = require('../config/db');

// // POST /api/resumes/generate
// router.post('/generate', authenticate, upload.fields([
//   { name: 'resume', maxCount: 1 },
//   { name: 'jobDescFile', maxCount: 1 }
// ]), async (req, res) => {
//   const resumeFile = req.files?.resume?.[0];
//   const jdFile = req.files?.jobDescFile?.[0];
//   const jdText = req.body?.jobDescText;

//   if (!resumeFile) {
//     return res.status(400).json({ error: 'Resume file is required' });
//   }
//   if (!jdFile && !jdText) {
//     return res.status(400).json({ error: 'Job description is required' });
//   }

//   try {
//     const resumeText = await extractText(resumeFile.path, resumeFile.mimetype);
//     const jobDescriptionText = jdFile
//       ? await extractText(jdFile.path, jdFile.mimetype)
//       : jdText;

//     const generatedMarkdown = await generateResume(resumeText, jobDescriptionText);

//     // Parse ATS score and job title from markdown
//     const atsMatch = generatedMarkdown.match(/---ATS_SCORE---\s*\n?(\d+)/);
//     const titleMatch = generatedMarkdown.match(/---JOB_TITLE---\s*\n?(.+)/);
//     const atsScore = atsMatch ? Math.max(0, Math.min(100, parseInt(atsMatch[1], 10))) : null;
//     const jobTitle = titleMatch ? titleMatch[1].trim().slice(0, 80) : null;
//     const optimizedResume = generatedMarkdown
//     .split('---ATS_SCORE---')[0]
//     .split('---JOB_TITLE---')[0]
//     .trim();
//     // Save to resume_history table
//     const userId = req.user.id || req.user.userId;
//     await pool.query(
//       `INSERT INTO resume_history (user_id, job_title, ats_score, original_resume, job_description, optimized_resume, created_at)
//        VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
//       [userId, jobTitle, atsScore, resumeText.slice(0, 20000), jobDescriptionText.slice(0, 10000), optimizedResume]
//     );

//     res.json({ success: true, resume: optimizedResume, atsScore, jobTitle });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message || 'Something went wrong' });
//   } finally {
//     if (resumeFile) deleteFile(resumeFile.path);
//     if (jdFile) deleteFile(jdFile.path);
//   }
// });

// // GET /api/resumes/history
// router.get('/history', authenticate, async (req, res) => {
//   try {
//     const userId = req.user.id || req.user.userId;
//     const { rows } = await pool.query(
//       `SELECT id, job_title, ats_score, created_at, optimized_resume
//        FROM resume_history
//        WHERE user_id = $1
//        ORDER BY created_at DESC
//        LIMIT 50`,
//       [userId]
//     );
//     res.json({ success: true, items: rows });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// // POST /api/resumes/download/docx
// router.post('/download/docx', async (req, res) => {
//   const { resume } = req.body;
//   if (!resume) return res.status(400).json({ error: 'No resume content' });

//   try {
//     const buffer = await markdownToDocx(resume);
//     res.setHeader('Content-Disposition', 'attachment; filename="optimized-resume.docx"');
//     res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
//     res.send(buffer);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to generate DOCX' });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const authenticate = require('../middleware/authenticate');
const { extractText, deleteFile } = require('../services/parser');
const { generateResume } = require('../services/gemini');
const { markdownToDocx } = require('../services/exporter');
const pool = require('../config/db');

// Strip markdown table separator rows before sending to exporter
function stripTableSeparators(markdown) {
  return markdown
    .split('\n')
    .filter(line => {
      if (!line.trim().startsWith('|')) return true;
      const cells = line.split('|').slice(1, -1).map(c => c.trim());
      return !cells.every(c => /^[-:]+$/.test(c) || c === '');
    })
    .join('\n');
}

// POST /api/resumes/generate
router.post('/generate', authenticate, upload.fields([
  { name: 'resume', maxCount: 1 },
  { name: 'jobDescFile', maxCount: 1 }
]), async (req, res) => {
  const resumeFile = req.files?.resume?.[0];
  const jdFile = req.files?.jobDescFile?.[0];
  const jdText = req.body?.jobDescText;

  if (!resumeFile) {
    return res.status(400).json({ error: 'Resume file is required' });
  }
  if (!jdFile && !jdText) {
    return res.status(400).json({ error: 'Job description is required' });
  }

  try {
    const resumeText = await extractText(resumeFile.path, resumeFile.mimetype);
    const jobDescriptionText = jdFile
      ? await extractText(jdFile.path, jdFile.mimetype)
      : jdText;

    const generatedMarkdown = await generateResume(resumeText, jobDescriptionText);

    // Parse ATS score and job title from markdown
    const atsMatch = generatedMarkdown.match(/---ATS_SCORE---\s*\n?(\d+)/);
    const titleMatch = generatedMarkdown.match(/---JOB_TITLE---\s*\n?(.+)/);
    const atsScore = atsMatch ? Math.max(0, Math.min(100, parseInt(atsMatch[1], 10))) : null;
    const jobTitle = titleMatch ? titleMatch[1].trim().slice(0, 80) : null;

    const optimizedResume = generatedMarkdown
      .split('---ATS_SCORE---')[0]
      .split('---JOB_TITLE---')[0]
      .trim();

    // Save to resume_history table
    const userId = req.user.id || req.user.userId;
    await pool.query(
      `INSERT INTO resume_history (user_id, job_title, ats_score, original_resume, job_description, optimized_resume, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [userId, jobTitle, atsScore, resumeText.slice(0, 20000), jobDescriptionText.slice(0, 10000), optimizedResume]
    );

    res.json({ success: true, resume: optimizedResume, atsScore, jobTitle });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Something went wrong' });
  } finally {
    if (resumeFile) deleteFile(resumeFile.path);
    if (jdFile) deleteFile(jdFile.path);
  }
});

// GET /api/resumes/history
router.get('/history', authenticate, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    const { rows } = await pool.query(
      `SELECT id, job_title, ats_score, created_at, optimized_resume
       FROM resume_history
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [userId]
    );
    res.json({ success: true, items: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/resumes/download/docx
router.post('/download/docx', async (req, res) => {
  const { resume } = req.body;
  if (!resume) return res.status(400).json({ error: 'No resume content' });

  try {
    // Strip separator rows BEFORE passing to exporter
    const cleanedResume = stripTableSeparators(resume);
    const buffer = await markdownToDocx(cleanedResume);
    res.setHeader('Content-Disposition', 'attachment; filename="optimized-resume.docx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate DOCX' });
  }
});

module.exports = router;