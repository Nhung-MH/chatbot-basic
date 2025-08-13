document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    // Function to add a message to the chat
    function addMessage(content, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        if (typeof content === 'string') {
            messageContent.textContent = content;
        } else {
            messageContent.innerHTML = content;
        }
        
        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);
        
        // Auto scroll to the bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to send a message to the server
    async function sendMessage(message) {
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message }),
            });
            
            const data = await response.json();
            
            // Check if there's a download URL
            if (data.download_url) {
                // First add the message to the chat with downloading indicator
                const downloadingMessageContent = `
                    <span class="downloading">⬇️ Đang tạo file Excel và bắt đầu tải xuống tự động...</span>
                `;
                addMessage(downloadingMessageContent);
                
                // Create a hidden iframe to trigger the download
                const downloadContainer = document.getElementById('download-container');
                downloadContainer.innerHTML = ''; // Clear previous downloads
                
                // Create and trigger an automatic download
                const downloadLink = document.createElement('a');
                downloadLink.href = data.download_url;
                downloadLink.setAttribute('download', data.filename);
                downloadLink.style.display = 'none';
                downloadContainer.appendChild(downloadLink);
                
                // Trigger the download
                downloadLink.click();
                
                // Add a message with confirmation and backup download link
                setTimeout(() => {
                    const botResponse = `
                        <span style="color: #4CAF50; font-weight: bold;">✅ File Excel đã được tạo và tự động tải xuống.</span>
                        <br><br>
                        Nếu tải xuống không tự động bắt đầu, hãy nhấn vào liên kết này:
                        <br>
                        <a href="${data.download_url}" class="download-button">Tải xuống file ${data.filename}</a>
                    `;
                    addMessage(botResponse);
                }, 2000);
            } else {
                addMessage(data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            addMessage('Xin lỗi, đã xảy ra lỗi khi xử lý yêu cầu của bạn.');
        }
    }

    // Event listeners
    sendButton.addEventListener('click', () => {
        const message = userInput.value.trim();
        if (message) {
            addMessage(message, true);
            sendMessage(message);
            userInput.value = '';
        }
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const message = userInput.value.trim();
            if (message) {
                addMessage(message, true);
                sendMessage(message);
                userInput.value = '';
            }
        }
    });
});
