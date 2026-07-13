import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";

const DISCORD_ID = "Alice#1234";
const REQUIRED_CONVERSATIONS = 5;

function ChatPage({ onBack, onChangePage }) {
  const [inputText, setInputText] = useState("");
  const [conversationCount, setConversationCount] = useState(1);
  const [copied, setCopied] = useState(false);
  const [isReplying, setIsReplying] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "other",
      text: "今日APEXしませんか？",
    },
    {
      id: 2,
      sender: "me",
      text: "21時からならできます！",
    },
    {
      id: 3,
      sender: "other",
      text: "いいですね！VCありで大丈夫ですか？",
    },
  ]);

  const discordUnlocked =
    conversationCount >= REQUIRED_CONVERSATIONS;

  const remainingConversations = Math.max(
    REQUIRED_CONVERSATIONS - conversationCount,
    0
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, discordUnlocked, isReplying]);

  useEffect(() => {
    if (!isReplying) {
      inputRef.current?.focus();
    }
  }, [isReplying]);

  const handleSend = () => {
    const trimmedText = inputText.trim();

    if (!trimmedText || isReplying) return;

    const newMessage = {
      id: Date.now(),
      sender: "me",
      text: trimmedText,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText("");
    setIsReplying(true);

    setTimeout(() => {
      const replies = [
        "いいですね😊",
        "了解です！",
        "楽しみにしてます！",
        "VCありでいきましょう！",
        "じゃあ21時集合で！",
        "よろしくお願いします！",
        "そのキャラ使ってます？",
        "ランク回しましょう！",
      ];

      const randomReply =
        replies[Math.floor(Math.random() * replies.length)];

      const replyMessage = {
        id: Date.now() + 1,
        sender: "other",
        text: randomReply,
      };

      setMessages((prev) => [...prev, replyMessage]);

      // 相手から返信が来た時点で1往復として数える
      setConversationCount((prev) => prev + 1);
      setIsReplying(false);
    }, 1000);
  };

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.nativeEvent.isComposing
    ) {
      handleSend();
    }
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD_ID);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "Discord IDをコピーできませんでした。",
        error
      );
    }
  };

  return (
    <div className="app">
      <div className="chat-page">
        <div className="chat-header">
          <button
            className="back-btn"
            onClick={onBack}
            aria-label="スワイプ画面に戻る"
          >
            ←
          </button>

          <div className="chat-user-icon">A</div>

          <div className="chat-user-info">
            <h2>Alice</h2>
            <p>APEX Legends / Platinum</p>
          </div>
        </div>

        <div className="chat-messages">
          <div className="discord-progress">
            {discordUnlocked ? (
              <span>
                🔓 Discord交換が解放されました
              </span>
            ) : (
              <>
                <span>
                  🔒 あと{remainingConversations}
                  往復でDiscord解放
                </span>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        (conversationCount /
                          REQUIRED_CONVERSATIONS) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </>
            )}
          </div>

          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.sender}`}
            >
              {message.text}
            </div>
          ))}

          {isReplying && (
            <div className="typing-indicator">
              Aliceが入力中...
            </div>
          )}

          {discordUnlocked && (
            <div className="discord-card">
              <h3>
                🎉 Discord交換が解放されました！
              </h3>

              <p>
                5往復以上チャットしたので交換できます。
              </p>

              <div className="discord-id">
                <span>Discord</span>
                <strong>{DISCORD_ID}</strong>
              </div>

              <button
                className="copy-btn"
                type="button"
                onClick={handleCopyDiscord}
              >
                {copied
                  ? "✓ コピーしました！"
                  : "Discord IDをコピー"}
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            placeholder={
              isReplying
                ? "Aliceが返信しています..."
                : "メッセージを入力..."
            }
            onChange={(event) =>
              setInputText(event.target.value)
            }
            onKeyDown={handleKeyDown}
            disabled={isReplying}
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!inputText.trim() || isReplying}
          >
            送信
          </button>
        </div>
      </div>

      <Navbar
        page="chat"
        onChangePage={onChangePage}
      />
    </div>
  );
}

export default ChatPage;