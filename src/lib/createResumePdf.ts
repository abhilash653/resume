import { jsPDF } from 'jspdf';
import { resumeData } from '../data/resume';

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 32;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;

const NAME_SIZE = 16;
const BODY_SIZE = 8.5;
const HEADING_SIZE = 10.5;

const NAME_GAP = 16;
const SECTION_GAP = 14;
const BULLET_GAP = 3.5;
const BODY_LINE_HEIGHT = 10.5;
const START_Y = MARGIN + 24;
const PARAGRAPH_GAP = 3;

type Cursor = {
  y: number;
};

function setFont(doc: jsPDF, bold = false, italic = false) {
  if (bold && italic) {
    doc.setFont('helvetica', 'boldoblique');
    return;
  }
  if (bold) {
    doc.setFont('helvetica', 'bold');
    return;
  }
  if (italic) {
    doc.setFont('helvetica', 'oblique');
    return;
  }
  doc.setFont('helvetica', 'normal');
}

function formatLink(value: string) {
  return value.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

function writeText(
  doc: jsPDF,
  x: number,
  y: number,
  text: string,
  opts?: { size?: number; bold?: boolean; italic?: boolean; align?: 'left' | 'center' | 'right' },
) {
  setFont(doc, opts?.bold, opts?.italic);
  doc.setFontSize(opts?.size ?? BODY_SIZE);
  doc.setTextColor(0, 0, 0);
  doc.text(text, x, y, { align: opts?.align ?? 'left' });
}

function writeWrappedText(
  doc: jsPDF,
  cursor: Cursor,
  text: string,
  opts?: { size?: number; bold?: boolean; italic?: boolean; width?: number },
) {
  const width = opts?.width ?? CONTENT_WIDTH;
  setFont(doc, opts?.bold, opts?.italic);
  doc.setFontSize(opts?.size ?? BODY_SIZE);
  doc.setTextColor(0, 0, 0);
  const lines = doc.splitTextToSize(text, width) as string[];
  doc.text(lines, MARGIN, cursor.y);
  cursor.y += lines.length * BODY_LINE_HEIGHT;
  return lines.length;
}

function writeSectionTitle(doc: jsPDF, cursor: Cursor, title: string) {
  writeText(doc, MARGIN, cursor.y, title, { size: HEADING_SIZE, bold: true });
  cursor.y += 4;
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.35);
  doc.line(MARGIN, cursor.y, PAGE_WIDTH - MARGIN, cursor.y);
  cursor.y += SECTION_GAP;
}

function writeBulletList(doc: jsPDF, cursor: Cursor, bullets: readonly string[], width = CONTENT_WIDTH) {
  bullets.forEach((bullet) => {
    setFont(doc, false, false);
    doc.setFontSize(BODY_SIZE);
    const lines = doc.splitTextToSize(`• ${bullet}`, width) as string[];
    doc.text(lines, MARGIN, cursor.y);
    cursor.y += lines.length * BODY_LINE_HEIGHT + BULLET_GAP;
  });
}

function writeSkillLine(doc: jsPDF, cursor: Cursor, category: string, items: string[]) {
  setFont(doc, true, false);
  doc.setFontSize(BODY_SIZE);
  const label = `${category}: `;
  doc.text(label, MARGIN, cursor.y);
  const labelWidth = doc.getTextWidth(label);
  setFont(doc, false, false);
  doc.setFontSize(BODY_SIZE);
  const lines = doc.splitTextToSize(items.join(', '), CONTENT_WIDTH - labelWidth) as string[];
  doc.text(lines, MARGIN + labelWidth, cursor.y);
  cursor.y += lines.length * BODY_LINE_HEIGHT;
}

function writeEntryHeader(doc: jsPDF, cursor: Cursor, left: string, right: string, leftWidth = CONTENT_WIDTH - 80) {
  const leftLines = doc.splitTextToSize(left, leftWidth) as string[];
  const leftHeight = leftLines.length * BODY_LINE_HEIGHT;
  writeWrappedText(doc, cursor, left, { size: BODY_SIZE, bold: true, width: leftWidth });
  const rightX = PAGE_WIDTH - MARGIN;
  setFont(doc, false, true);
  doc.setFontSize(BODY_SIZE);
  doc.text(right, rightX, cursor.y - leftHeight + 0.5, { align: 'right' });
  cursor.y += PARAGRAPH_GAP;
}

function writeContactColumns(doc: jsPDF, cursor: Cursor) {
  const mid = PAGE_WIDTH / 2;
  const colLeft = MARGIN;
  const colRight = mid + 10;

  writeText(doc, colLeft, cursor.y, `Email: ${resumeData.contacts.email}`, { size: BODY_SIZE });
  writeText(doc, colRight, cursor.y, `Phone: ${resumeData.contacts.phone}`, { size: BODY_SIZE });
  cursor.y += BODY_LINE_HEIGHT + 2;
  writeText(doc, colLeft, cursor.y, `LinkedIn: ${formatLink(resumeData.contacts.linkedin)}`, { size: BODY_SIZE });
  writeText(doc, colRight, cursor.y, `GitLab: ${formatLink(resumeData.contacts.gitlab)}`, { size: BODY_SIZE });
  cursor.y += BODY_LINE_HEIGHT + 2;
  writeText(doc, mid, cursor.y, `GitHub: ${formatLink(resumeData.contacts.github)}`, {
    size: BODY_SIZE,
    align: 'center',
  });
  cursor.y += 10;
}

const PAGE_BOTTOM = PAGE_HEIGHT - 40;

function checkPageBreak(doc: jsPDF, cursor: Cursor, needed: number) {
  if (cursor.y + needed > PAGE_BOTTOM) {
    doc.addPage();
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, 'F');
    cursor.y = START_Y;
  }
}

function startNewPage(doc: jsPDF, cursor: Cursor) {
  doc.addPage();
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, 'F');
  cursor.y = START_Y;
}

export function createResumePdf() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  doc.setProperties({
    title: `${resumeData.name} Resume`,
    subject: 'ATS-friendly resume',
    author: resumeData.name,
    creator: 'React + TypeScript + jsPDF',
  });

  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, 'F');

  const cursor: Cursor = { y: START_Y };

  writeText(doc, PAGE_WIDTH / 2, cursor.y, resumeData.name, { size: NAME_SIZE, bold: true, align: 'center' });
  cursor.y += NAME_GAP;

  writeContactColumns(doc, cursor);

  checkPageBreak(doc, cursor, 25);
  writeSectionTitle(doc, cursor, 'Education');
  resumeData.education.forEach((item) => {
    checkPageBreak(doc, cursor, 30);
    writeEntryHeader(doc, cursor, item.institution, item.period);
    writeWrappedText(doc, cursor, item.degree, { size: BODY_SIZE });
    cursor.y += PARAGRAPH_GAP;
  });

  checkPageBreak(doc, cursor, 25);
  writeSectionTitle(doc, cursor, 'Work Experience');
  resumeData.experience.forEach((item) => {
    checkPageBreak(doc, cursor, 50);
    writeEntryHeader(doc, cursor, item.title, item.period);
    writeBulletList(doc, cursor, item.bullets);
    cursor.y += PARAGRAPH_GAP;
  });

  checkPageBreak(doc, cursor, 25);
  writeSectionTitle(doc, cursor, 'Internship Projects');
  resumeData.internshipProjects.forEach((item) => {
    checkPageBreak(doc, cursor, 40);
    writeText(doc, MARGIN, cursor.y, item.title, { size: BODY_SIZE, bold: true });
    cursor.y += 8;
    writeBulletList(doc, cursor, item.bullets);
    cursor.y += PARAGRAPH_GAP;
  });

  checkPageBreak(doc, cursor, 25);
  writeSectionTitle(doc, cursor, 'Hackathon & Personal Projects');
  resumeData.hackathonProjects.forEach((item) => {
    checkPageBreak(doc, cursor, 40);
    writeText(doc, MARGIN, cursor.y, item.title, { size: BODY_SIZE, bold: true });
    cursor.y += 8;
    writeBulletList(doc, cursor, item.bullets);
    cursor.y += PARAGRAPH_GAP;
  });

  checkPageBreak(doc, cursor, 25);
  writeSectionTitle(doc, cursor, 'Skills');
  resumeData.skills.forEach((item) => {
    checkPageBreak(doc, cursor, 12);
    writeSkillLine(doc, cursor, item.category, item.items);
  });
  cursor.y += PARAGRAPH_GAP;

  checkPageBreak(doc, cursor, 25);
  writeSectionTitle(doc, cursor, 'Certifications');
  writeBulletList(doc, cursor, resumeData.certifications);

  return doc;
}
