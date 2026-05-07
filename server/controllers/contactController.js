const Contact = require("../models/contact");
const nodemailer = require("nodemailer");

exports.sendContact = async (req, res) => {
  try {

    console.log("📩 Request Body:", req.body);

    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      subject,
      message,
      interest
    } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing"
      });
    }

    // ✅ Save to MongoDB
    const contact = new Contact({
      firstName,
      lastName,
      email,
      phone,
      company,
      subject,
      message,
      interest
    });

    const savedContact = await contact.save();

    console.log("✅ Saved to MongoDB:", savedContact);

    // OPTIONAL: Send Email (does not block database save)
    try {

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `New Contact Form: ${subject}`,
        text: `
Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Company: ${company}
Interest: ${interest}

Message:
${message}
`
      });

      console.log("📧 Email sent");

    } catch (mailError) {

      console.log("⚠ Email failed but data saved:", mailError.message);

    }

    res.status(200).json({
      success: true,
      message: "Contact saved successfully",
      data: savedContact
    });

  } catch (error) {

    console.error("❌ Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }
};