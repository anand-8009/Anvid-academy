import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Synchronized validation regexes matching firebase-blueprint.json & firestore.rules
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+0-9\s\-()]{7,25}$/;

// In-memory sliding window IP rate limiter (max 8 enquiries per 15 minutes)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function isSpamSubmission(body: Record<string, unknown>): boolean {
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  const elapsedMs = typeof body.elapsedMs === 'number' ? body.elapsedMs : 5000;
  return honeypot.length > 0 || elapsedMs < 300;
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function sendAcademyNotificationEmail(subject: string, lines: string[]): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ACADEMY_NOTIFICATION_EMAIL || 'anvidacademy@gmail.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Anvid Academy <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        text: lines.join('\n'),
      }),
    });
    return response.ok;
  } catch (error) {
    console.error('Resend notification error:', error);
    return false;
  }
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post('/api/enquiries/school', async (req: Request, res: Response) => {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    res.status(429).json({
      ok: false,
      error: 'Too many enquiries submitted from this connection. Please wait a few minutes.',
    });
    return;
  }

  const body = (req.body ?? {}) as Record<string, unknown>;
  if (isSpamSubmission(body)) {
    res.status(400).json({ ok: false, error: 'Invalid form submission detected.' });
    return;
  }

  const schoolName = cleanStr(body.schoolName, 160);
  const contactPersonName = cleanStr(body.contactPersonName, 100);
  const designation = cleanStr(body.designation, 100);
  const email = cleanStr(body.email, 150);
  const phone = cleanStr(body.phone, 25);
  const city = cleanStr(body.city, 80);
  const studentCount = cleanStr(body.studentCount, 60);
  const preferredProgramme = cleanStr(body.preferredProgramme, 120);
  const message = cleanStr(body.message, 1500);
  const sourcePage = cleanStr(body.sourcePage, 120) || '/schools';

  if (
    schoolName.length < 2 ||
    contactPersonName.length < 2 ||
    designation.length < 2 ||
    !EMAIL_REGEX.test(email) ||
    !PHONE_REGEX.test(phone) ||
    city.length < 2 ||
    studentCount.length < 1 ||
    preferredProgramme.length < 2
  ) {
    res.status(400).json({
      ok: false,
      error: 'Please complete all required school enquiry fields with valid contact details.',
    });
    return;
  }

  const emailDispatched = await sendAcademyNotificationEmail(
    `[School Partnership Lead] ${schoolName} (${city})`,
    [
      'New School Partnership Enquiry — Anvid Academy',
      `School: ${schoolName}`,
      `Contact Person: ${contactPersonName} (${designation})`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `City: ${city}`,
      `Student Size: ${studentCount}`,
      `Preferred Programme: ${preferredProgramme}`,
      `Source Page: ${sourcePage}`,
      `Message: ${message || '(None)'}`,
      `Submitted At: ${new Date().toISOString()}`,
    ]
  );

  res.json({ ok: true, validated: true, emailDispatched });
});

app.post('/api/enquiries/individual', async (req: Request, res: Response) => {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    res.status(429).json({
      ok: false,
      error: 'Too many enquiries submitted from this connection. Please wait a few minutes.',
    });
    return;
  }

  const body = (req.body ?? {}) as Record<string, unknown>;
  if (isSpamSubmission(body)) {
    res.status(400).json({ ok: false, error: 'Invalid form submission detected.' });
    return;
  }

  const fullName = cleanStr(body.fullName, 100);
  const email = cleanStr(body.email, 150);
  const phone = cleanStr(body.phone, 25);
  const city = cleanStr(body.city, 80);
  const learnerProfile = cleanStr(body.learnerProfile, 80);
  const courseSlug = cleanStr(body.courseSlug, 100);
  const courseTitle = cleanStr(body.courseTitle, 140);
  const enquiryType = cleanStr(body.enquiryType, 40);
  const message = cleanStr(body.message, 1500);
  const sourcePage = cleanStr(body.sourcePage, 120) || '/courses';

  const validTypes = new Set(['course_admission', 'counselling_call', 'general_contact']);

  if (
    fullName.length < 2 ||
    !EMAIL_REGEX.test(email) ||
    !PHONE_REGEX.test(phone) ||
    city.length < 2 ||
    learnerProfile.length < 2 ||
    courseSlug.length < 1 ||
    courseTitle.length < 2 ||
    !validTypes.has(enquiryType)
  ) {
    res.status(400).json({
      ok: false,
      error: 'Please complete all required fields with a valid email and phone number.',
    });
    return;
  }

  const emailDispatched = await sendAcademyNotificationEmail(
    `[Individual Enquiry] ${fullName} – ${courseTitle}`,
    [
      'New Individual Course Enquiry — Anvid Academy',
      `Learner Name: ${fullName}`,
      `Background: ${learnerProfile}`,
      `Course / Focus: ${courseTitle} (${courseSlug})`,
      `Enquiry Type: ${enquiryType}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `City: ${city}`,
      `Source Page: ${sourcePage}`,
      `Message: ${message || '(None)'}`,
      `Submitted At: ${new Date().toISOString()}`,
    ]
  );

  res.json({ ok: true, validated: true, emailDispatched });
});

app.all('/api/*', (_req: Request, res: Response) => {
  res.status(404).json({ ok: false, error: 'API route not found.' });
});

app.use((err: unknown, req: Request, res: Response, next: express.NextFunction) => {
  if (req.path.startsWith('/api/')) {
    console.error('API error:', err);
    res.status(400).json({ ok: false, error: 'Invalid request payload.' });
    return;
  }
  next(err);
});

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const rawProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https');
  const proto = rawProto === 'http' ? 'http' : 'https';
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000');
  const safeHost = rawHost.replace(/[^a-zA-Z0-9.\-:]/g, '');
  return `${proto}://${safeHost || 'localhost:3000'}`;
}

app.get('/robots.txt', (req: Request, res: Response) => {
  const baseUrl = getBaseUrl(req);
  res.type('text/plain').send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n')
  );
});

app.get('/sitemap.xml', (req: Request, res: Response) => {
  const baseUrl = getBaseUrl(req);
  const paths = [
    '/',
    '/schools',
    '/courses',
    '/courses/ai-foundations-and-practical-literacy',
    '/courses/ai-builder-no-code-and-workflows',
    '/courses/applied-ai-systems-and-agentic-workflows',
    '/projects',
    '/about',
    '/resources',
    '/resources/how-artificial-intelligence-actually-works-plain-english',
    '/resources/why-schools-need-practical-ai-literacy-classes-8-to-10',
    '/resources/writing-clear-prompts-beyond-one-line-questions',
    '/resources/building-a-verified-study-assistant-workflow',
    '/resources/using-ai-for-daily-productivity-without-losing-focus',
    '/resources/five-practical-ai-projects-non-coders-can-build',
    '/resources/spotting-deepfakes-bias-and-misinformation-in-class',
    '/resources/ai-skills-for-non-technical-graduates',
    '/contact',
    '/faqs',
    '/privacy-policy',
    '/terms',
  ];

  const urlsXml = paths
    .map(
      (route) =>
        `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`
    )
    .join('\n');

  res
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>`
    );
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Anvid Academy server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
