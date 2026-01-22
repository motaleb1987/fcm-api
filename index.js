const express = require("express");
const admin = require("firebase-admin");
const bodyParser = require("body-parser");
const cors = require("cors");

// আপনার service-account.json ফাইলটি লোড করা হচ্ছে
const serviceAccount = require("./service-account.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/send-notification", async (req, res) => {
  const { title, body, token } = req.body;

  if (!title || !body || !token) {
    return res.status(400).json({
      success: false,
      message: "title, body and token plz provide ",
    });
  }

  const message = {
    notification: {
      title: title,
      body: body,
    },
    token: token, // ডিভাইস থেকে পাওয়া FCM Token
  };

  try {
    const response = await admin.messaging().send(message);
    res.json({
      success: true,
      message: "Notification সফলভাবে পাঠানো হয়েছে!",
      messageId: response,
    });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});