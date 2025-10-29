## InsightBot – Local AI-style Chatbot (No external APIs)

### Project Structure
```
ai-chatbot/
├── client/        # React frontend (Vite)
└── server/        # Flask backend
```

### Backend – Flask
Run the API server on port 5000.
```
cd server
python -m pip install -r requirements.txt
python app.py
```

### Frontend – React
Run the web app (Vite dev server on port 5173). The `npm start` command is mapped to Vite.
```
cd client
npm install
npm start
```

### Features
- Keyword/regex based replies
- Handles: hello/greetings, name inquiry, time/date, creator, and fallback
- Clean responsive UI with typing dots while waiting

### Example Interaction
User: Hello
Bot: Hi there! How can I help you?

User: What’s the time?
Bot: The current time is 7:42 PM.

User: Who made you?
Bot: I was created by Annu as part of an internship project at Insighte 😄

### Notes
- Frontend calls `http://127.0.0.1:5000/chat`. Ensure the Flask server is running.
- CORS is enabled on the backend.


