const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // Import Mongoose
const { chatWithAI , getHistory} = require('./controller/chatController');

const app = express();
app.use(cors());
app.use(express.json());

// --- CONNECT TO MONGODB ---

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB Error:", err));

app.post('/api/chat', chatWithAI);
app.get('/api/chat', getHistory);

app.listen(5000, () => console.log("Server running on port 5000"));