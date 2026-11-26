import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const TO_EMAIL    = 'saey.egyptian@gmail.com';
const WA_NUMBER   = '201227853267';

// ── In-memory sliding window rate limiter ────────────────────────────────────
const RATE_LIMIT_MAX       = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now         = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const hits        = (ipHits.get(ip) ?? []).filter((t) => t > windowStart);
  hits.push(now);
  ipHits.set(ip, hits);
  if (ipHits.size > 5000) {
    for (const [key, times] of ipHits) {
      if (times.every((t) => t <= windowStart)) ipHits.delete(key);
    }
  }
  return hits.length > RATE_LIMIT_MAX;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'عدد المحاولات تجاوز الحد المسموح. حاول مجدداً بعد 10 دقائق.' },
      { status: 429, headers: { 'Retry-After': '600' } }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Email service not configured.' }, { status: 503 });
  }

  const resend = new Resend(apiKey);

  try {
    const body = await req.json();
    const { name, email, phone, service, budget, businessType, message } = body;

    if (!name || !message) {
      return NextResponse.json({ error: 'Name and message are required.' }, { status: 400 });
    }

    // Sanitize
    const safeName         = escapeHtml(String(name).trim().slice(0, 200));
    const safeEmail        = email        ? escapeHtml(String(email).trim().slice(0, 200))        : '';
    const safePhone        = phone        ? escapeHtml(String(phone).trim().slice(0, 50))         : '';
    const safeService      = service      ? escapeHtml(String(service).trim().slice(0, 200))      : '';
    const safeBudget       = budget       ? escapeHtml(String(budget).trim().slice(0, 100))       : '';
    const safeBusinessType = businessType ? escapeHtml(String(businessType).trim().slice(0, 200)) : '';
    const safeMessage      = escapeHtml(String(message).trim().slice(0, 5000));

    // Build WhatsApp quick-reply link
    const waText = encodeURIComponent(
      `🔔 طلب عرض سعر جديد من الموقع\n\n` +
      `👤 الاسم: ${safeName}\n` +
      `📱 الهاتف: ${safePhone || '—'}\n` +
      (safeService      ? `🎯 الخدمة: ${safeService}\n`       : '') +
      (safeBudget       ? `💰 الميزانية: ${safeBudget}\n`      : '') +
      (safeBusinessType ? `🏢 النشاط: ${safeBusinessType}\n`   : '') +
      `\n📝 التفاصيل:\n${safeMessage.slice(0, 300)}`
    );
    const waLink = `https://wa.me/${WA_NUMBER}?text=${waText}`;

    const { data, error } = await resend.emails.send({
      from: 'وكالة سعي للتسويق الرقمي <onboarding@resend.dev>',
      to: [TO_EMAIL],
      replyTo: safeEmail || undefined,
      subject: `🔔 طلب عرض سعر جديد من ${safeName} — سعي`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #f8faff; border-radius: 16px; overflow: hidden;">

          <!-- Header -->
          <div style="background: linear-gradient(135deg, #146CFF, #6A3DFF); padding: 32px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 900;">وكالة سعي للتسويق الرقمي</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px;">🔔 طلب عرض سعر جديد من الموقع</p>
          </div>

          <!-- Alert Banner -->
          <div style="background: #FFF7ED; border: 1px solid #FED7AA; padding: 16px 24px; text-align: center;">
            <p style="margin: 0; color: #C2410C; font-size: 14px; font-weight: 700;">
              ⚡ رد على الطلب خلال 24 ساعة عبر واتساب
            </p>
          </div>

          <!-- Body -->
          <div style="padding: 32px; background: white;">
            <h2 style="color: #07152E; font-size: 18px; margin: 0 0 20px; border-bottom: 2px solid #F4F7FF; padding-bottom: 12px;">
              تفاصيل الطلب
            </h2>

            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background: #F4F7FF;">
                <td style="padding: 12px 8px; color: #374151; font-size: 13px; width: 140px; font-weight: 700; border-radius: 4px;">👤 الاسم</td>
                <td style="padding: 12px 8px; color: #07152E; font-size: 15px; font-weight: 700;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #374151; font-size: 13px; font-weight: 700;">📱 الهاتف / واتساب</td>
                <td style="padding: 12px 0; color: #07152E; font-size: 14px;">
                  <a href="https://wa.me/${WA_NUMBER.replace(/^20/, '')}${safePhone.replace(/^0/, '').replace(/\D/g, '')}" style="color: #16A34A; font-weight: 700; text-decoration: none;">
                    ${safePhone || '—'}
                  </a>
                </td>
              </tr>
              ${safeEmail ? `
              <tr style="background: #F4F7FF;">
                <td style="padding: 12px 8px; color: #374151; font-size: 13px; font-weight: 700;">📧 البريد الإلكتروني</td>
                <td style="padding: 12px 8px; color: #146CFF; font-size: 14px;">
                  <a href="mailto:${safeEmail}" style="color: #146CFF; text-decoration: none;">${safeEmail}</a>
                </td>
              </tr>` : ''}
              ${safeService ? `
              <tr>
                <td style="padding: 12px 0; color: #374151; font-size: 13px; font-weight: 700;">🎯 الخدمة المطلوبة</td>
                <td style="padding: 12px 0; color: #07152E; font-size: 14px; font-weight: 600;">${safeService}</td>
              </tr>` : ''}
              ${safeBudget ? `
              <tr style="background: #F4F7FF;">
                <td style="padding: 12px 8px; color: #374151; font-size: 13px; font-weight: 700;">💰 الميزانية الشهرية</td>
                <td style="padding: 12px 8px; color: #07152E; font-size: 14px; font-weight: 600;">${safeBudget}</td>
              </tr>` : ''}
              ${safeBusinessType ? `
              <tr>
                <td style="padding: 12px 0; color: #374151; font-size: 13px; font-weight: 700;">🏢 نوع النشاط</td>
                <td style="padding: 12px 0; color: #07152E; font-size: 14px;">${safeBusinessType}</td>
              </tr>` : ''}
            </table>

            <!-- Message -->
            <div style="margin-top: 24px; padding: 20px; background: #F4F7FF; border-radius: 12px; border-right: 4px solid #146CFF;">
              <p style="color: #374151; font-size: 12px; font-weight: 700; margin: 0 0 8px; letter-spacing: 1px;">📝 تفاصيل المشروع</p>
              <p style="color: #07152E; font-size: 15px; line-height: 1.8; margin: 0; white-space: pre-wrap;">${safeMessage}</p>
            </div>

            <!-- WhatsApp CTA -->
            <div style="margin-top: 28px; text-align: center;">
              <a href="${waLink}"
                style="display: inline-block; background: linear-gradient(135deg, #25D366, #128C7E); color: white; padding: 16px 36px; border-radius: 12px; text-decoration: none; font-weight: 900; font-size: 15px;">
                💬 رد على ${safeName} عبر واتساب
              </a>
            </div>

            ${safeEmail ? `
            <div style="margin-top: 12px; text-align: center;">
              <a href="mailto:${safeEmail}?subject=رد على طلب عرض السعر — سعي للتسويق الرقمي"
                style="display: inline-block; background: linear-gradient(135deg, #146CFF, #6A3DFF); color: white; padding: 12px 28px; border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 13px;">
                📧 رد عبر الإيميل
              </a>
            </div>` : ''}
          </div>

          <!-- Footer -->
          <div style="padding: 20px 32px; background: #07152E; text-align: center;">
            <p style="color: rgba(255,255,255,0.5); font-size: 12px; margin: 0;">
              وكالة سعي للتسويق الرقمي · salemrizk.online
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (err) {
    console.error('API error:', err);
    return NextResponse.json({ error: 'Server error.' }, { status: 500 });
  }
}
