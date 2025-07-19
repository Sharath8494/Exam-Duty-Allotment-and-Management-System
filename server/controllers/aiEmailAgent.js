const axios = require('axios');
const nodemailer = require('nodemailer');
require('dotenv').config(); // This loads the .env file

// 1. Function to get email content from Ollama (TinyLLaMA)
async function getTinyLLaMAEmailContent(prompt) {
  console.log("email agent triggered");
  const response = await axios.post('http://localhost:11434/api/generate', {
    model: 'gemma:2b',
    prompt: prompt,
    stream: false
  });

  return response.data.response.trim(); // Clean the output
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

module.exports = { getTinyLLaMAEmailContent, sendEmail };
