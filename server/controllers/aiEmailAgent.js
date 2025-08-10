const axios = require('axios');
const nodemailer = require('nodemailer');
require('dotenv').config();

// 1. Function to get email content from Gemini API
async function getGeminiEmailContent(prompt) {
  console.log("Email agent triggered");
  try {
    const response = await axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': process.env.GEMINI_API_KEY
        }
      }
    );

    return response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 
           "Could not generate email content. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    throw new Error("Failed to generate email content");
  }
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

module.exports = { 
  getGeminiEmailContent,
  sendEmail 
};