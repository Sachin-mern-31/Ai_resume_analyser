import fs from 'fs/promises';
import path from 'path';
import mammoth from 'mammoth';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');

export default async function parseResume(filePath) {
  const ext = path.extname(filePath).toLowerCase();

  try {
    const fileBuffer = await fs.readFile(filePath);

    if (ext === '.pdf') {
      const data = await pdfParse(fileBuffer);
      return data.text.slice(0, 1500);
    }

    if (ext === '.docx') {
      const { value } = await mammoth.extractRawText({ buffer: fileBuffer });
      return value.slice(0, 1500);
    }

    if (ext === '.doc') {
      // DOC parsing is not always reliable; fallback to raw text conversion.
      const raw = fileBuffer.toString('utf8');
      return raw.slice(0, 1500);
    }

    return '';
  } catch (error) {
    console.error('Failed to parse resume:', error.message);
    return '';
  }
}
