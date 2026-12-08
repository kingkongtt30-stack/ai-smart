
const chatInput = document.getElementById("chat-input");
const sendButton = document.getElementById("send-button");
const chatMessages = document.getElementById("chat-messages");
const chatStatus = document.getElementById("chat-status");

// Hàm hiển thị tin nhắn
function addMessage(role, text) {
    const messageDiv = document.createElement("div");

    if (role === "user") {
        messageDiv.className = "user-message";
        messageDiv.textContent = text;
    } else {
        messageDiv.className = "ai-message";

        const contentDiv = document.createElement("div");
        contentDiv.className = "message-content";

        const title = document.createElement("strong");
        title.textContent = "AI SMART";

        const paragraph = document.createElement("p");
        paragraph.textContent = text;

        contentDiv.appendChild(title);
        contentDiv.appendChild(paragraph);
        messageDiv.appendChild(contentDiv);
    }

    chatMessages.appendChild(messageDiv);

    // Tự cuộn xuống tin nhắn mới nhất
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Hàm gửi tin nhắn đến AI
async function sendMessage() {
    const message = chatInput.value.trim();

    if (message === "") {
        return;
    }

    // Hiển thị câu hỏi của người dùng
    addMessage("user", message);

    // Xóa nội dung ô nhập
    chatInput.value = "";

    // Khóa nút gửi khi AI đang xử lý
    sendButton.disabled = true;
    chatStatus.textContent = "AI SMART đang suy nghĩ...";

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.reply || "Có lỗi xảy ra.");
        }

        // Hiển thị câu trả lời của AI
        addMessage("ai", data.reply);

        chatStatus.textContent = "AI SMART đã trả lời.";
    } catch (error) {
        addMessage(
            "ai",
            "Không thể kết nối với AI. Hãy kiểm tra Ollama và máy chủ Flask."
        );

        chatStatus.textContent = "Đã xảy ra lỗi kết nối.";
        console.error("Lỗi gửi tin nhắn:", error);
    } finally {
        sendButton.disabled = false;
        chatInput.focus();
    }
}

// Khi nhấn nút GỬI TIN NHẮN
sendButton.addEventListener("click", sendMessage);

// Khi nhấn Enter trong ô nhập
chatInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});
