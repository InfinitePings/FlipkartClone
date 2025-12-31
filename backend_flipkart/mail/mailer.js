const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});
const sendMail = async (to, subject, htmlContent) => {
  try {
    await transporter.sendMail({
      from: `"MyApp" <${process.env.MAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    });
  } catch (err) {
    console.error("Nodemailer Error:", err.message);
    throw err; // 🔥 VERY IMPORTANT
  }
};

module.exports = sendMail;
