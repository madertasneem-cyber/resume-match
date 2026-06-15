const API_URL = 'http://localhost:3001';

export async function generateResumeFromBackend(
  resumeFile: File,
  jobDescText: string,
  jobDescFile?: File | null
): Promise<{ success: boolean; resume: string }> {
  const formData = new FormData();
  
  // Append resume file
  formData.append('resume', resumeFile);
  
  // Append job description
  if (jobDescText.trim()) {
    formData.append('jobDescText', jobDescText.trim());
  } else if (jobDescFile) {
    formData.append('jobDescFile', jobDescFile);
  }

  const response = await fetch(`${API_URL}/api/resume/generate`, {
    method: 'POST',
    body: formData,
    // DO NOT set Content-Type header — browser sets it automatically
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Backend error');
  }

  return response.json();
}

export async function downloadDocxFromBackend(resumeMarkdown: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/resume/download/docx`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resume: resumeMarkdown }),
  });

  if (!response.ok) throw new Error('Failed to download DOCX');

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'optimized-resume.docx';
  a.click();
  window.URL.revokeObjectURL(url);
}