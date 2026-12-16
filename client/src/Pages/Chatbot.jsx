import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { Capacitor } from "@capacitor/core";
import { SpeechRecognition as NativeSpeechRecognition } from "@capacitor-community/speech-recognition";
import Nav from "../Components/Nav";
import Sidebar from "../Components/Sidebar";
import { BsWechat } from "react-icons/bs";
import {
  FaPaperPlane,
  FaRobot,
  FaUser,
  FaTrash,
  FaRegLightbulb,
   FaMicrophone ,
   FaVolumeUp,
} from "react-icons/fa";


const Chatbot = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);

  const initialMessage = {
    role: "assistant",
    content:
      "Hello! 👋 I'm your SmartCivic AI Assistant. I can help you report civic issues, track your complaints, and answer questions about SmartCivic. How can I help you today?",
  };

  const [messages, setMessages] = useState(() => {
  const savedChat = sessionStorage.getItem("smartcivicChat");

  return savedChat ? JSON.parse(savedChat) : [initialMessage];
});
useEffect(() => {
  sessionStorage.setItem(
    "smartcivicChat",
    JSON.stringify(messages)
  );
}, [messages]);
  const bottomRef = useRef(null);

  const suggestions = [
    "How do I report an issue?",
    "How can I track my complaint?",
    "When will my report be resolved?",
    "What issues can I report?",
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, loading]);

  const sendMessage = async (text = input) => {
    if (!text.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: text.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      
     const response = await axios.post(
      `${API_URL}/chatbot`,
      {
        message: text.trim(),
      },
      {
        withCredentials: true,
      }
    );

    const botMessage = {
      role: "assistant",
      content: response.data.reply,
    };

    setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([initialMessage]);
    setInput("");
  };
   const startListening = async () => {

    if (listening) return;

    // Android App
    if (Capacitor.isNativePlatform()) {

        try {
            setListening(true);

            const { available } =
                await NativeSpeechRecognition.available();

            if (!available) {
                alert("Speech recognition is not available.");
                return;
            }

            const permission =
                await NativeSpeechRecognition.requestPermissions();

            if (permission.speechRecognition !== "granted") {
                alert("Please allow microphone permission.");
                return;
            }

            const result = await NativeSpeechRecognition.start({
                language: "en-IN",
                maxResults: 1,
                prompt: "Speak now...",
                partialResults: false,
                popup: true
            });

            if (result.matches?.length > 0) {
                setInput(result.matches[0]);
            }

        } catch (error) {
            console.error(error);
            alert("Voice input failed. Please try again.");
        } finally {
            setListening(false);
        }

        return;
    }

    // Existing Website Logic
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice input is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        setListening(true);

        const audio = new Audio("/audio/mic-start.wav");
        audio.volume = 0.5;
        audio.play().catch(console.error);
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
    };

    recognition.onend = () => {
        setListening(false);
    };

    recognition.onerror = (event) => {
        setListening(false);

        if (
            event.error === "network" ||
            event.error === "service-not-allowed"
        ) {
            alert("Voice input is unavailable. Please try Google Chrome.");
        } else if (event.error === "not-allowed") {
            alert("Please allow microphone permission.");
        }
    };

    recognition.start();
};
  return (
    <div className="min-h-screen w-full bg-[#0d1015] pt-16 text-white">
      <Nav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex">
        <div
         className={`w-0 shrink-0 transition-all duration-300 ${
  sidebarOpen ? "md:w-60" : "md:w-20"
}`}
        >
          <Sidebar isOpen={sidebarOpen} />
        </div>

        <main className="min-w-0 flex-1 p-5 text-white md:p-8">

          <h1 className="text-3xl font-bold md:text-4xl">
            SmartCivic{" "}
            <span className="text-amber-400">
              AI Assistant
            </span>
          </h1>

          <p className="mt-2 text-zinc-400">
            Assistant for civic reporting guidance and status help.
          </p>

          <section className="mt-8 flex h-[70vh] min-h-[450px] flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#131720]">

            {/* Chat Header */}

            <div className="flex items-center justify-between border-b border-zinc-800 p-4 md:px-6">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-400">
                  <BsWechat className="text-2xl" />
                </div>

                <div>
                  <h2 className="font-semibold text-white">
                    SmartCivic Assistant
                  </h2>

                  <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                    <span className="h-2 w-2 rounded-full bg-green-400"></span>
                    Assistant Interface
                  </div>
                </div>

              </div>

              <button
                onClick={clearChat}
                disabled={loading}
                title="Clear conversation"
                className="flex items-center gap-2 rounded-lg border border-zinc-800 px-3 py-2 text-sm text-zinc-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
              >
                <FaTrash className="text-xs" />
                <span className="hidden sm:inline">
                  Clear Chat
                </span>
              </button>

            </div>

           

            <div className="flex-1 space-y-6 overflow-y-auto bg-[#0d1015] p-4 md:p-6">

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 ${
                    message.role === "user"
                      ? "flex-row-reverse"
                      : ""
                  }`}
                >

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      message.role === "user"
                        ? "bg-zinc-800 text-zinc-300"
                        : "border border-amber-400/20 bg-amber-400/10 text-amber-400"
                    }`}
                  >
                    {message.role === "user" ? (
                      <FaUser className="text-sm" />
                    ) : (
                      <FaRobot />
                    )}
                  </div>

                  <div className="max-w-[85%] md:max-w-[75%]">

                    <p
                      className={`mb-1.5 text-xs text-zinc-500 ${
                        message.role === "user"
                          ? "text-right"
                          : ""
                      }`}
                    >
                      {message.role === "user"
                        ? "You"
                        : "SmartCivic AI"}
                    </p>

                    <div
                      className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-7 md:text-base ${
                        message.role === "user"
                          ? "rounded-tr-sm bg-amber-400 font-medium text-[#0d1015]"
                          : "rounded-tl-sm border border-zinc-800 bg-[#191e27] text-zinc-200"
                      }`}
                    >
                      {message.content}
                    </div>

                  </div>
                </div>
              ))}

              {/* Suggested Questions */}

              {messages.length === 1 && !loading && (
                <div className="pt-4 md:pl-12">

                  <div className="mb-3 flex items-center gap-2 text-sm text-zinc-400">
                    <FaRegLightbulb className="text-amber-400" />
                    Suggested Questions
                  </div>

                  <div className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">

                    {suggestions.map((question) => (
                      <button
                        key={question}
                        onClick={() => sendMessage(question)}
                        className="rounded-xl border border-zinc-800 bg-[#131720] px-4 py-3 text-left text-sm text-zinc-300 transition hover:border-amber-400/50 hover:bg-amber-400/5 hover:text-amber-400"
                      >
                        {question}
                      </button>
                    ))}

                  </div>
                </div>
              )}

              {/* Typing Indicator */}

              {loading && (
                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                    <FaRobot />
                  </div>

                  <div className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#191e27] px-5 py-4">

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
                </div>
              )}

              <div ref={bottomRef} />

            </div>

           

            <div className="border-t border-zinc-800 bg-[#131720] p-4 md:px-6">

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-3 rounded-xl border border-zinc-700 bg-[#0d1015] p-2 transition focus-within:border-amber-400/60"
              >

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about SmartCivic..."
                  maxLength={1000}
                  aria-label="Chat message"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 md:text-base"
                />
                  <button
                  type="button"
                  onClick={startListening}
                  disabled={listening || loading}
                  title="voice input"
                  > <FaMicrophone   className={`cursor-pointer text-xl transition-all duration-300 hover:scale-110 ${
                    listening
                      ? "animate-pulse text-red-500"
                      : "text-zinc-400 hover:text-amber-400"
                  }`}/>
                  </button>

                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-[#0d1015] transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FaPaperPlane />
                </button>

              </form>

              <p className="mt-3 text-center text-xs text-zinc-500">
                SmartCivic AI may make mistakes. Please verify important information.
              </p>

            </div>

          </section>

          <p className="mt-4 text-center text-xs text-zinc-500">
            Powered by SmartCivic · Building better communities together.
          </p>

        </main>
      </div>
    </div>
  );
};

export default Chatbot;
