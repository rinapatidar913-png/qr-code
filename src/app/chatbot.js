"use client";
import { useState } from 'react';

const studentData = {
    "name": "Aryan Sharma",
    "class": "8th - A",
    "roll no": "25",
    "father's name": "Rajesh Sharma",
    "mother's name": "Priya Sharma",
    "blood group": "O+",
    "age": "13 years",
    "school": "Delhi Public School",
    "school contact": "011-2567-8900",
    "class teacher": "Mrs. Anita Verma",
    "emergency contacts": {
        "father": "+91 98765-43210",
        "mother": "+91 98765-43211",
        "guardian": "+91 98765-43212"
    },
    "medical conditions": "Asthma (mild)",
    "allergies": "Peanuts, Dust, Pollen",
    "medications": "Inhaler (in case of emergency)",
    "family doctor": "Dr. Sumitra (+91 98765-43213)",
    "address": "123, Model Town, Delhi - 110009",
    "transport": "School Bus - Route No. 5"
};

function getBotResponse(message) {
    message = message.toLowerCase();
    
    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! How can I help you today?";
    } else if (message.includes("name")) {
        return `The student's name is ${studentData.name}.`;
    } else if (message.includes("class")) {
        return `Aryan is in class ${studentData.class}.`;
    } else if (message.includes("blood group")) {
        return `Aryan's blood group is ${studentData["blood group"]}.`;
    } else if (message.includes("allergies")) {
        return `Aryan is allergic to ${studentData.allergies}.`;
    } else if (message.includes("contact")) {
        let contacts = "";
        for (const [key, value] of Object.entries(studentData["emergency contacts"])) {
            contacts += `${key}: ${value}, `;
        }
        return `Here are the emergency contacts: ${contacts.slice(0, -2)}.`;
    } else if (message.includes("health") || message.includes("medical")) {
        return `Aryan has ${studentData["medical conditions"]} and is allergic to ${studentData.allergies}.`;
    } else {
        return "I'm sorry, I don't have that information. Please ask another question.";
    }
}

export default function Chatbot() {
    const [messages, setMessages] = useState([{ text: "Hello! I'm here to help. Ask me anything about Aryan's information.", sender: "bot" }]);
    const [inputValue, setInputValue] = useState("");

    const handleSendMessage = () => {
        if (inputValue.trim() === "") return;

        const newMessages = [...messages, { text: inputValue, sender: "user" }];
        setMessages(newMessages);

        const botResponse = getBotResponse(inputValue);
        setTimeout(() => {
            setMessages(prevMessages => [...prevMessages, { text: botResponse, sender: "bot" }]);
        }, 500);

        setInputValue("");
    };

    return (
        <div className="chatbot-container">
            <div className="chatbot-header">
                <h4>AI Assistant</h4>
            </div>
            <div className="chatbot-body">
                {messages.map((msg, index) => (
                    <div key={index} className={`chat-message ${msg.sender}-message`}>
                        <div className="message-bubble">{msg.text}</div>
                    </div>
                ))}
            </div>
            <div className="chatbot-input">
                <input 
                    type="text" 
                    placeholder="Ask a question..." 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button onClick={handleSendMessage}>➤</button>
            </div>
        </div>
    );
}