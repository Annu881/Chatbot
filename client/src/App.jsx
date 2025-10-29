import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'

const API_BASE = 'http://127.0.0.1:5000'

function TypingDots() {
	return (
		<div className="typing">
			<span></span><span></span><span></span>
		</div>
	)
}

function ChatBubble({ sender, text }) {
	const isUser = sender === 'user'
	return (
		<div className={`bubble ${isUser ? 'user' : 'bot'}`}>
			{text}
		</div>
	)
}

export default function App() {
	const [messages, setMessages] = useState([
		{ sender: 'bot', text: 'Hi there! I\'m InsightBot. Ask me about time, date, or say hello.' }
	])
	const [input, setInput] = useState('')
	const [loading, setLoading] = useState(false)
	const scrollRef = useRef(null)

	useEffect(() => {
		if (scrollRef.current) {
			scrollRef.current.scrollTop = scrollRef.current.scrollHeight
		}
	}, [messages, loading])

	async function sendMessage(e) {
		e?.preventDefault()
		const text = input.trim()
		if (!text || loading) return

		setMessages(prev => [...prev, { sender: 'user', text }])
		setInput('')
		setLoading(true)
		try {
			const res = await axios.post(`${API_BASE}/chat`, { message: text })
			const reply = res?.data?.reply ?? "I’m still learning! Can you rephrase that?"
			setMessages(prev => [...prev, { sender: 'bot', text: reply }])
		} catch (err) {
			setMessages(prev => [...prev, { sender: 'bot', text: 'Oops! I could not reach the server.' }])
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="container">
			<header className="header">InsightBot 🤖</header>
			<main ref={scrollRef} className="messages">
				{messages.map((m, idx) => (
					<ChatBubble key={idx} sender={m.sender} text={m.text} />
				))}
				{loading && (
					<div className="bubble bot"><TypingDots /></div>
				)}
			</main>
			<form className="composer" onSubmit={sendMessage}>
				<input
					type="text"
					placeholder="Type a message..."
					value={input}
					onChange={e => setInput(e.target.value)}
					autoFocus
				/>
				<button type="submit" disabled={loading || !input.trim()}>Send</button>
			</form>
		</div>
	)
}


