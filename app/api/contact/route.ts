import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { siteConfig } from '@/lib/data';

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, company, budget, message } = await request.json();

    // Validate environment variables
    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPass = process.env.EMAIL_PASS?.trim();

    const isPlaceholderValue = (value?: string) =>
      !value || value.includes('your-') || value.includes('example') || value.includes('placeholder');

    if (isPlaceholderValue(emailUser) || isPlaceholderValue(emailPass)) {
      console.error('Email credentials are not configured');
      return NextResponse.json(
        {
          success: false,
          message: 'Email service is not configured yet. Please set real Gmail credentials in the server environment.',
        },
        { status: 500 }
      );
    }

    // Create a transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Email content for Weblix
    const mailOptions = {
      from: emailUser,
      to: siteConfig.email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    // Send confirmation email to customer
    const confirmationEmail = {
      from: emailUser,
      to: email,
      subject: 'We received your message - Weblix Digital World',
      html: `
        <h2>Thanks for reaching out!</h2>
        <p>Hi ${name},</p>
        <p>We've received your message and will get back to you within 24 hours with a free quotation.</p>
        <p>In the meantime, if you have any urgent questions, feel free to contact us:</p>
        <p><strong>Phone:</strong> ${siteConfig.phone}</p>
        <p><strong>Email:</strong> ${siteConfig.email}</p>
        <br>
        <p>Best regards,<br>Weblix Digital World Team</p>
      `,
    };

    await transporter.sendMail(confirmationEmail);

    return NextResponse.json({ success: true, message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to send email',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
