import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import bgVideo from '../assets/BG1.mp4'; // Import the video

const ChatbotPage = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState([
        { role: 'assistant', content: `Hi ${user ? user.fullName : 'there'}! I'm EcoBot. How can I help you today?` }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages }),
            });

            if (!response.body) return;

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let assistantResponse = '';
            
            setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                const chunk = decoder.decode(value);
                assistantResponse += chunk;

                setMessages(prev => {
                    const updatedMessages = [...prev];
                    updatedMessages[updatedMessages.length - 1].content = assistantResponse;
                    return updatedMessages;
                });
            }
        } catch (error) {
            console.error('Error fetching chat response:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I am having trouble connecting. Please try again later.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    const styles = {
        pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
        videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
        overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
        content: { position: 'relative', zIndex: 1, padding: '2rem', maxWidth: '800px', margin: '80px auto 0 auto', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' },
        chatContainer: {
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(12px)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            overflow: 'hidden',
        },
        chatWindow: { flexGrow: 1, overflowY: 'auto', padding: '1rem' },
        message: { marginBottom: '1rem', padding: '0.8rem 1.2rem', borderRadius: '10px', maxWidth: '80%', wordWrap: 'break-word' },
        userMessage: { backgroundColor: '#61dafb', color: '#282c34', marginLeft: 'auto', borderBottomRightRadius: '0' },
        assistantMessage: { backgroundColor: '#3a3f47', color: 'white', marginRight: 'auto', borderBottomLeftRadius: '0' },
        inputArea: { display: 'flex', padding: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' },
        input: { flexGrow: 1, padding: '0.8rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '1rem' },
        button: { padding: '0.8rem 1.5rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer', marginLeft: '1rem' },
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.overlay}></div>
            <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
            <div style={styles.content}>
                <div style={styles.chatContainer}>
                    <div style={styles.chatWindow}>
                        {messages.map((msg, index) => (
                            <div key={index} style={{ ...styles.message, ...(msg.role === 'user' ? styles.userMessage : styles.assistantMessage) }}>
                                {msg.content}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    <div style={styles.inputArea}>
                        <input
                            type="text"
                            style={styles.input}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                            placeholder="Ask about waste sorting..."
                            disabled={isLoading}
                        />
                        <button onClick={handleSend} style={styles.button} disabled={isLoading}>
                            {isLoading ? '...' : 'Send'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatbotPage;
