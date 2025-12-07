import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ======================
// EMAIL TRANSPORT CONFIG
// ======================
let transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "info@cartospatialtechnologies.com",  // your email
    pass: "YOUR-APP-PASSWORD",                  // Google App Password
  },
});

// ======================
// API ROUTE
// ======================
app.post("/api/request-quote", async (req, res) => {
  const data = req.body;

  const emailContent = `
New Quote Request from Cartospatial Website

Name: ${data.name}
Company: ${data.company || "-"}
Email: ${data.email}
Phone: ${data.phone}
Service: ${data.service}
Location: ${data.location}
Budget: ${data.budget || "-"}
Preferred Contact: ${data.contactPreference}

Project Details:
${data.message}
  `;

  try {
    await transporter.sendMail({
      from: `"Cartospatial Website" <info@cartospatialtechnologies.com>`,
      to: "info@cartospatialtechnologies.com",
      subject: "New Quote Request Received",
      text: emailContent,
    });

    res.json({ success: true });
  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).json({ success: false, error: "Email failed" });
  }
});

// ======================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
