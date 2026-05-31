import { useState, useEffect } from "react";
import { Search, Paperclip, LayoutGrid, Send, ArrowLeft } from "lucide-react";

export interface Contact {
  id: number;
  name: string;
  preview: string;
  avatar: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  date: string;
  time: string;
  sender: "them" | "me";
}

const CONTACTS: Contact[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    preview: "See you at 2 PM!",
    avatar: "https://i.pravatar.cc/40?img=47",
  },
  {
    id: 2,
    name: "Marvin McKinney",
    preview: "That's amazing, thank you so much!",
    avatar: "https://i.pravatar.cc/40?img=12",
  },
  {
    id: 3,
    name: "Theresa Webb",
    preview: "Yes, confirmed!",
    avatar: "https://i.pravatar.cc/40?img=5",
  },
  {
    id: 4,
    name: "Darrell Steward",
    preview: "That's amazing, thank you so much!",
    avatar: "https://i.pravatar.cc/40?img=15",
  },
];

const MESSAGES: ChatMessage[] = [
  {
    id: 1,
    text: "I want to meet with you ! If you free next Sunday.",
    date: "14/06/2025",
    time: "2:06 Pm",
    sender: "them",
  },
  {
    id: 2,
    text: "Yes. full of free just for your ? just tell me place name?",
    date: "14/06/2025",
    time: "2:10 Pm",
    sender: "me",
  },
  {
    id: 3,
    text: "Where you will want to go every time",
    date: "14/06/2025",
    time: "2:35 Pm",
    sender: "them",
  },
  {
    id: 4,
    text: "Yes. I love this place & also you after meet that time.",
    date: "14/06/2025",
    time: "2:40 Pm",
    sender: "me",
  },
];

function ContactItem({
  contact,
  isActive,
  onClick,
}: {
  contact: Contact;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer border-b border-gray-50 transition-colors hover:bg-gray-50 ${isActive ? "bg-gray-50 border-r-2 border-r-gray-900" : ""}`}
    >
      <img
        src={contact.avatar}
        alt={contact.name}
        className="w-10 h-10 rounded-full object-cover shrink-0"
      />
      <div className="min-w-0">
        <div className="text-[14px] font-semibold text-gray-900 truncate">
          {contact.name}
        </div>
        <div className="text-[12px] text-gray-500 truncate">
          {contact.preview}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isMe = msg.sender === "me";
  return (
    <div className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
      <div
        className={`w-fit max-w-[85%] sm:max-w-[75%] px-4 py-3 rounded-2xl text-[13px] md:text-[14px] leading-relaxed ${isMe ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"}`}
      >
        {msg.text}
      </div>
      <span className="text-[10px] md:text-[11px] text-gray-400 mt-1 px-1">
        {msg.time}
      </span>
    </div>
  );
}

export default function MessageLayout() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [input, setInput] = useState("");

  // ১০২৪ পিএক্স এর উপরে গেলে অটোমেটিক প্রথম কন্টাক্ট সিলেক্ট হবে
  useEffect(() => {
    if (window.innerWidth >= 1024) setSelectedId(1);
  }, []);

  const activeContact = CONTACTS.find((c) => c.id === selectedId) ?? null;
  const isListView = selectedId === null;

  return (
    <div className="p-3 sm:p-5 md:p-6 lg:p-8 bg-[#F9FAFB] h-screen flex flex-col">
      {/* Header - Hidden on Mobile/Tablet when chat is open */}
      <div
        className={`mb-4 lg:mb-6 ${!isListView ? "hidden lg:block" : "block"}`}
      >
        <h1 className="text-[22px] md:text-[26px] lg:text-[28px] font-bold text-gray-900 leading-tight">
          Messages
        </h1>
        <p className="text-[13px] lg:text-[14px] text-gray-500 mt-1">
          Easy contact with your mentor
        </p>
      </div>

      <div className="flex-1 flex gap-0 lg:gap-5 min-h-0">
        {/* Contact List Panel */}
        {/* 'lg' এর নিচে এটি কেবল তখনই দেখাবে যখন কোনো চ্যাট সিলেক্ট করা নেই */}
        <div
          className={`
          bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden
          w-full lg:w-[280px] xl:w-[320px] shrink-0
          ${isListView ? "flex" : "hidden lg:flex"}
        `}
        >
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3.5 py-2.5">
              <Search size={16} className="text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search contacts..."
                className="flex-1 text-[13px] text-gray-700 bg-transparent outline-none placeholder-gray-400"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {CONTACTS.map((c) => (
              <ContactItem
                key={c.id}
                contact={c}
                isActive={selectedId === c.id}
                onClick={() => setSelectedId(c.id)}
              />
            ))}
          </div>
        </div>

        {/* Chat Window Panel */}
        <div
          className={`
          bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden flex-1 min-w-0
          ${!isListView ? "flex" : "hidden lg:flex"}
        `}
        >
          {activeContact ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center gap-3 px-4 md:px-6 py-3.5 border-b border-gray-100 bg-white">
                <button
                  className="lg:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors"
                  onClick={() => setSelectedId(null)}
                >
                  <ArrowLeft size={20} />
                </button>
                <div className="relative">
                  <img
                    src={activeContact.avatar}
                    alt={activeContact.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div className="min-w-0">
                  <div className="text-[15px] font-bold text-gray-900 truncate">
                    {activeContact.name}
                  </div>
                  <div className="text-[11px] text-green-500 font-medium">
                    Online
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-5 bg-[#fafafa]/30">
                {MESSAGES.map((msg) => (
                  <MessageBubble key={msg.id} msg={msg} />
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100">
                <div className="flex items-center gap-2 max-w-[1000px] mx-auto">
                  <button className="p-2.5 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors shrink-0">
                    <Paperclip size={20} />
                  </button>
                  <div className="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 gap-2">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      className="flex-1 text-[14px] text-gray-700 bg-transparent outline-none placeholder-gray-400"
                    />
                    <button
                      className={`${input.trim() ? "text-gray-900" : "text-gray-300"} transition-colors`}
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <LayoutGrid className="text-gray-300" size={32} />
              </div>
              <h3 className="text-gray-900 font-semibold mb-1">
                Your Messages
              </h3>
              <p className="text-gray-400 text-[13px] max-w-[200px]">
                Select a contact to start a conversation
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
