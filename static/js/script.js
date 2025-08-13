document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    // Function to add a message to the chat
    function addMessage(content, isUser = false, hasAction = false) {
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
        
        // Add action button if needed
        if (hasAction) {
            const actionButton = document.createElement('button');
            actionButton.className = 'excel-download-btn';
            actionButton.innerHTML = '📥 Tải file Excel';
            actionButton.onclick = function() {
                // Open the Excel file in a new window
                window.open('/generate-excel', '_blank');
                
                // Add a confirmation message
                const confirmationMessage = document.createElement('div');
                confirmationMessage.className = 'download-status';
                confirmationMessage.innerHTML = '<span class="success-message">✅ Đã bắt đầu tải xuống file Excel</span>';
                messageContent.appendChild(confirmationMessage);
            };
            messageContent.appendChild(actionButton);
        }
        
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
            
            // Check if there's an action button to be added
            if (data.action_button && data.file_action === 'excel') {
                addMessage(data.message, false, true);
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
