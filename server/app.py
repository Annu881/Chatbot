# app.py (Flask backend)
from flask import Flask, request, jsonify
from flask_cors import CORS
import datetime
import random

app = Flask(__name__)
CORS(app)

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_message = data.get("message", "").lower()

    if "hello" in user_message or "hi" in user_message:
        bot_reply = random.choice([
            "Hi there! How can I assist you today?",
            "Hello! I'm InsightBot 😊",
            "Hey! What brings you here?"
        ])
    elif "time" in user_message:
        bot_reply = f"The current time is {datetime.datetime.now().strftime('%I:%M %p')}."
    elif "date" in user_message:
        bot_reply = f"Today's date is {datetime.date.today()}."
    elif "your name" in user_message or "who are you" in user_message:
        bot_reply = "I'm InsightBot, created by Annu Rana for the Insighte internship project 🤖"
    elif "automation" in user_message:
        bot_reply = "Automation workflows help perform repetitive tasks automatically using software or scripts."
    elif "react" in user_message:
        bot_reply = "React is a JavaScript library for building dynamic, interactive web UIs."
    elif "html" in user_message:
        bot_reply = "HTML defines the structure of web pages using elements like headings, paragraphs, and links."
    elif "css" in user_message:
        bot_reply = "CSS styles the appearance of web pages — colors, layouts, and fonts."
    elif "javascript" in user_message:
        bot_reply = "JavaScript adds interactivity to web pages, like buttons, animations, and dynamic content."
    elif "thank" in user_message:
        bot_reply = "You're welcome! 😊"
    else:
        bot_reply = random.choice([
            "I'm still learning! Can you rephrase that?",
            "Interesting! Tell me more about it.",
            "Hmm... I’ll try to understand that better next time!"
        ])

    return jsonify({"reply": bot_reply})

if __name__ == '__main__':
    app.run(debug=True)
