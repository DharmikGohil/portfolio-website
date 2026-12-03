import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';

type ContactData = {
    name: string;
    email: string;
    phone?: string;
    message: string;
};

const OWNER_EMAIL = 'mail@dharmikgohil.com';
const SITE = 'https://www.dharmikgohil.com';

// Visitor input goes into HTML emails, so escape it.
const escapeHtml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const firstName = (name: string) => name.trim().split(/\s+/)[0] || 'there';

function autoReply(name: string, message: string) {
    const first = escapeHtml(firstName(name));
    const quoted = escapeHtml(message.length > 1200 ? `${message.slice(0, 1200)}…` : message);

    const html = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1f2328; line-height: 1.6; font-size: 15px;">
  <p>Hi ${first},</p>
  <p>Thanks for reaching out through my website. Your message reached me, and I'll get back to you personally within a day or two.</p>
  <p>For reference, here's what you sent:</p>
  <blockquote style="margin: 16px 0; padding: 12px 16px; border-left: 3px solid #d0d7de; background: #f6f8fa; color: #57606a; white-space: pre-wrap;">${quoted}</blockquote>
  <p>If there's anything to add in the meantime, just reply to this email and it comes straight to me.</p>
  <p>In the meantime, you can see what I've been building on my <a href="${SITE}/work" style="color: #0969da;">projects page</a> or read my <a href="${SITE}/blog" style="color: #0969da;">blog</a>.</p>
  <p style="margin-top: 24px;">Talk soon,<br/><strong>Dharmik Gohil</strong><br/><span style="color: #57606a;">AI Product Engineer at Avesta Labs</span></p>
  <p style="margin-top: 24px; font-size: 13px; color: #57606a;">
    <a href="${SITE}" style="color: #57606a;">dharmikgohil.com</a> ·
    <a href="https://www.linkedin.com/in/dharmikgohil" style="color: #57606a;">LinkedIn</a> ·
    <a href="https://github.com/DharmikGohil" style="color: #57606a;">GitHub</a>
  </p>
</div>`;

    const text = `Hi ${firstName(name)},

Thanks for reaching out through my website. Your message reached me, and I'll get back to you personally within a day or two.

For reference, here's what you sent:

${message}

If there's anything to add in the meantime, just reply to this email and it comes straight to me.

Talk soon,
Dharmik Gohil
AI Product Engineer at Avesta Labs
${SITE}`;

    return { html, text };
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        const { name, email, phone, message }: ContactData = req.body;

        // Basic validation
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }

        if (!process.env.RESEND_API_KEY) {
            console.error('RESEND_API_KEY is not configured');
            return res.status(500).json({ message: 'Email service not configured' });
        }

        const resend = new Resend(process.env.RESEND_API_KEY);
        const from = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
        const owner = process.env.RESEND_TO_EMAIL || OWNER_EMAIL;
        const safe = {
            name: escapeHtml(name),
            email: escapeHtml(email),
            phone: escapeHtml(phone || 'Not provided'),
            message: escapeHtml(message),
        };

        // 1. Notify me. Replying to this email answers the visitor directly.
        const { error: notifyError } = await resend.emails.send({
            from,
            to: owner,
            replyTo: email,
            subject: `New message from ${name} via dharmikgohil.com`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">New contact form message</h2>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <p style="margin: 10px 0;"><strong>Name:</strong> ${safe.name}</p>
                        <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${safe.email}">${safe.email}</a></p>
                        <p style="margin: 10px 0;"><strong>Phone:</strong> ${safe.phone}</p>
                    </div>
                    <div style="border: 1px solid #dee2e6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <p style="line-height: 1.6; color: #555; white-space: pre-wrap; margin: 0;">${safe.message}</p>
                    </div>
                    <p style="color: #6c757d; font-size: 12px;">Sent ${new Date().toUTCString()} from the portfolio contact form. Hit reply to answer ${safe.name}.</p>
                </div>`,
            text: `New contact form message\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\n${message}\n\nHit reply to answer ${name}.`,
        });

        if (notifyError) {
            console.error('Failed to send notification via Resend:', notifyError);
            return res.status(500).json({ message: 'Failed to send email', error: notifyError.message });
        }

        // 2. Personal auto-reply to the visitor. A failure here must not fail the form:
        //    the message already reached me.
        const reply = autoReply(name, message);
        const { error: replyError } = await resend.emails.send({
            from: process.env.RESEND_REPLY_FROM || from,
            to: email,
            replyTo: OWNER_EMAIL,
            subject: `Thanks for reaching out, ${firstName(name)}`,
            html: reply.html,
            text: reply.text,
        });
        if (replyError) {
            console.error('Auto-reply not sent:', replyError);
        }

        res.status(200).json({ message: 'Message sent successfully' });
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            message: 'Internal server error',
            error: error instanceof Error ? error.message : 'Unknown error',
        });
    }
}
