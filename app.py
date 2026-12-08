
from flask import Flask, render_template, request, jsonify
import urllib.request
import json

app = Flask(__name__)


# TRANG CHU
@app.route("/")
def home():
    return render_template("index.html")


# CHAT VOI AI SMART
@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    message = data.get("message", "").strip()

    if not message:
        return jsonify({
            "reply": "Bạn hãy nhập câu hỏi nhé!"
        })

    # DU LIEU GUI DEN OLLAMA
    payload = {
        "model": "qwen2.5:3b",
        "messages": [
            {
                "role": "system",
                "content": (
                    "Bạn là AI SMART, trợ lý học tập thông minh. "
                    "Bạn luôn trả lời bằng tiếng Việt dễ hiểu. "
                    "Hãy giải thích kiến thức rõ ràng, "
                    "hướng dẫn học sinh từng bước."
                )
            },
            {
                "role": "user",
                "content": message
            }
        ],
        "stream": False
    }

    try:

        # KET NOI OLLAMA
        url = "http://localhost:11434/api/chat"

        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json"
            },
            method="POST"
        )

        # NHAN PHAN HOI TU AI
        with urllib.request.urlopen(
            req,
            timeout=180
        ) as response:

            result = json.loads(
                response.read().decode("utf-8")
            )

        ai_reply = result["message"]["content"]

        return jsonify({
            "reply": ai_reply
        })

    except Exception as error:

        print("LOI AI:", error)

        return jsonify({
            "reply": (
                "AI SMART chưa kết nối được với AI. "
                "Bạn hãy kiểm tra Ollama đang chạy nhé."
            )
        }), 500


# CHAY UNG DUNG
if __name__ == "__main__":
    app.run(debug=True)
