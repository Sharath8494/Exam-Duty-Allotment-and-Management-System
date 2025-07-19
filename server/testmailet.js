

// Load .env
const { getTinyLLaMAEmailContent, sendEmail } = require('./controllers/aiEmailAgent.js'); // Update with actual file name

(async () => {
  try {
    const prompt = 'Write a formal email to inform a professor about an upcoming exam duty on 20th July from 10 AM to 1 PM in Room 203.';
    
    const emailText = await getTinyLLaMAEmailContent(prompt);
    console.log('\n✅ AI Response:\n', emailText);
    
    // Comment this if you don’t want to send the email during testing
    await sendEmail('praneethkumar189201@gmail.com', 'Exam Duty Notification', emailText);
    console.log('\n📧 Email sent successfully!');
  } catch (err) {
    console.error('\n❌ Error:', err.message);
  }
})();
