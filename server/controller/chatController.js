// server/chatController.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Chat = require('../models/Chat');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

// 1. SIMPLE TEXT CHAT
const chatWithAI = async (req, res) => {
  const { userMessage } = req.body;

  try {
    // Basic Prompt
    const prompt = `You are a helpful TechShop Support Agent. User asks: ${userMessage}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const botReply = response.text();

    // Save Text to DB
    await Chat.create({ userMessage, botReply });
    
    res.json({ reply: botReply });

  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to process chat" });
  }
};

// 2. GET HISTORY
const getHistory = async (req, res) => {
  try {
    const chats = await Chat.find().sort({ timestamp: 1 });
    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch history" });
  }
};

module.exports = { chatWithAI, getHistory };