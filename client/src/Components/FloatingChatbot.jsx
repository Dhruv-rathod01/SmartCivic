import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { BsWechat } from "react-icons/bs";
import {
  FaTimes,
  FaPaperPlane,
  FaRobot,
  FaExpandAlt,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { Link } from "react-router-dom";

const FloatingChatbot = ({ isOpen, setIsOpen }) => {
  const API_URL = import.meta.env.VITE_API_URL;

  
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! 👋 I'm your SmartCivic AI Assistant. How can I help you today?",
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages, loading, isOpen]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const text = input.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/chatbot`,
        { message: text },
        { withCredentials: true }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed hidden md:block bottom-24 right-3 z-50 md:bottom-12 md:right-6">

    

      {isOpen && (
        <div className="mb-4 flex h-[480px] max-h-[75dvh] w-[360px] max-w-[calc(100vw-48px)] flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-[#131720] text-white shadow-2xl">


          <div className="flex items-center justify-between border-b border-zinc-800 bg-[#191e27] p-4">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-amber-400/10 p-3 text-amber-400">
                <FaRobot className="text-xl" />
              </div>

              <div>
                <h2 className="font-semibold">
                  SmartCivic AI
                </h2>

                <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  AI Assistant
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              <Link
                to="/chatbot"
                onClick={() => setIsOpen(false)}
                title="Open full chat"
                className="text-zinc-400 hover:text-amber-400"
              >
                <FaExpandAlt />
              </Link>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="cursor-pointer text-zinc-400 hover:text-red-400"
              >
                <FaTimes />
              </button>

            </div>

          </div>

          {/* Messages */}

          <div className="flex-1 space-y-4 overflow-y-auto bg-[#0d1015] p-4">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-xl px-3 py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-tr-sm bg-amber-400 text-[#0d1015]"
                      : "rounded-tl-sm border border-zinc-800 bg-[#191e27] text-zinc-200"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex w-fit gap-1.5 rounded-xl bg-[#191e27] px-4 py-4">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-2 w-2 animate-bounce rounded-full bg-amber-400"
                    style={{
                      animationDelay: `${dot * 150}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            <div ref={bottomRef} />

          </div>

         

          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-zinc-800 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask SmartCivic..."
              maxLength={1000}
              aria-label="Chat message"
              className="min-w-0 flex-1 rounded-xl border border-zinc-700 bg-[#0d1015] px-3 py-3 text-sm outline-none focus:border-amber-400"
            />

            <button
              type="submit"
              aria-label="Send message"
              disabled={loading || !input.trim()}
              className="cursor-pointer rounded-xl bg-amber-400 p-3.5 text-black transition hover:bg-amber-300 disabled:opacity-40"
            >
              <FaPaperPlane />
            </button>
          </form>

          <p className="pb-3 text-center text-[10px] text-zinc-500">
            AI may make mistakes. Verify important information.
          </p>

        </div>
      )}

      

      <div className="flex justify-end">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close assistant" : "Open assistant"}
          className="flex h-11 w-11 md:h-14 md:w-14 cursor-pointer items-center justify-center rounded-full bg-amber-400 text-2xl text-black shadow-lg shadow-amber-400/20 transition-all duration-300 hover:scale-110 hover:bg-amber-300"
        >
          {isOpen ? <FaTimes /> : < FaRobot   />}
        </button>
      </div>

    </div>
  );
};

export default FloatingChatbot;