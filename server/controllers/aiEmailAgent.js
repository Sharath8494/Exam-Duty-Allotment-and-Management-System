const axios = require('axios');
const nodemailer = require('nodemailer');

// 1. Function to get email content from Gemini
async function getGeminiEmailContent(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
    {
      contents: [{ parts: [{ text: prompt }] }]
    }
  );
  return response.data.candidates[0].content.parts[0].text;
}

// 2. Function to send email
async function sendEmail(to, subject, text) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: `Exam Duty System <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text
  });
}

module.exports = { getGeminiEmailContent, sendEmail }; 