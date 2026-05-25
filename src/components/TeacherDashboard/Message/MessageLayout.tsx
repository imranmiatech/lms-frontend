import { useState } from "react";
import { Search, Paperclip, LayoutGrid, Send } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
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

// ─── Mock Data ────────────────────────────────────────────────────────────────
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
    text: "Where you  will want to go every time",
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

// ─── Sub-Components ───────────────────────────────────────────────────────────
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
      className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer border-b border-gray-50 transition-colors hover:bg-gray-50 ${
        isActive ? "bg-gray-50" : ""
      }`}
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
        className={`max-w-[65%] px-4 py-3 rounded-2xl text-[14px] leading-relaxed ${
          isMe ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
        }`}
      >
        {msg.text}
      </div>
      <span className="text-[11px] text-gray-400 mt-1">
        {msg.date} | {msg.time}
      </span>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function MessageLayout() {
  const [selectedId, setSelectedId] = useState(1);
  const [input, setInput] = useState("");
  const activeContact = CONTACTS.find((c) => c.id === selectedId)!;

  return (
    <div className="p-8 bg-[#F9FAFB] min-h-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[28px] font-bold text-gray-900">Messages</h1>
        <p className="text-[14px] text-gray-500 mt-1">
          Easy contact with you mentor
        </p>
      </div>

      <div
        className="flex gap-5"
        style={{ height: "calc(100vh - 220px)", minHeight: 480 }}
      >
        {/* Contact List */}
        <div className="w-[300px] shrink-0 bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
              <input
                type="text"
                placeholder="Search by name"
                className="flex-1 text-[13px] text-gray-700 bg-transparent outline-none placeholder-gray-400"
              />
              <Search size={16} className="text-gray-400 shrink-0" />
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

        {/* Chat Window */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 shrink-0">
            <img
              src={activeContact.avatar}
              alt={activeContact.name}
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="text-[16px] font-semibold text-gray-900">
              {activeContact.name}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {MESSAGES.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}
          </div>

          {/* Input Bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-100 shrink-0">
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
              <Paperclip size={18} />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
              <LayoutGrid size={18} />
            </button>
            <div className="flex-1 flex items-center border border-gray-200 rounded-xl px-4 py-2 gap-2">
              <input
                type="text"
                placeholder="Send quick messages"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 text-[14px] text-gray-700 bg-transparent outline-none placeholder-gray-400"
              />
              <button className="text-blue-500 hover:text-blue-600 transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
