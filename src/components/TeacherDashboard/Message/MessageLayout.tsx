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
      className={`flex items-center gap-3 px-3 md:px-4 py-3 cursor-pointer border-b border-gray-50 transition-colors hover:bg-gray-50 ${isActive ? "bg-gray-50" : ""}`}
    >
      <img
        src={contact.avatar}
        alt={contact.name}
        className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover shrink-0"
      />
      <div className="min-w-0">
        <div className="text-[13px] md:text-[14px] font-semibold text-gray-900 truncate">
          {contact.name}
        </div>
        <div className="text-[11px] md:text-[12px] text-gray-500 truncate">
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
        className={`w-fit max-w-[75%] px-4 py-3 rounded-2xl text-[13px] md:text-[14px] leading-relaxed ${isMe ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"}`}
      >
        {msg.text}
      </div>
      <span className="text-[10px] md:text-[11px] text-gray-400 mt-1 px-1">
        {msg.date} | {msg.time}
      </span>
    </div>
  );
}

export default function MessageLayout() {
  // null = mobile list view | number = chat view
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [input, setInput] = useState("");

  // On md+ (≥768px) screens, auto-select first contact on mount
  useEffect(() => {
    if (window.innerWidth >= 768) setSelectedId(1);
  }, []);

  const activeContact = CONTACTS.find((c) => c.id === selectedId) ?? null;
  const isMobileListView = selectedId === null;

  return (
    /*
     * BREAKPOINT SIZING GUIDE
     * ─────────────────────────────────────────────────────────────
     * < 768px  (sm/mobile) : single-panel — list OR chat full width
     *   768px  (md/tablet) : two-panel side-by-side starts here
     *                        contact list = 220px, chat = flex-1
     *  1024px  (lg)        : contact list = 260px
     *  1280px  (xl)        : contact list = 300px
     * ─────────────────────────────────────────────────────────────
     * The outer padding also scales so the cards feel right-sized
     * at every step: p-3 → p-5 → p-6 → p-8
     */
    <div className="p-3 sm:p-5 md:p-6 lg:p-8 bg-[#F9FAFB] min-h-full">
      {/* Header — hidden on mobile when chat is open */}
      <div
        className={`mb-4 md:mb-5 lg:mb-6 ${!isMobileListView ? "hidden md:block" : "block"}`}
      >
        <h1 className="text-[22px] sm:text-[24px] md:text-[26px] lg:text-[28px] font-bold text-gray-900">
          Messages
        </h1>
        <p className="text-[12px] md:text-[13px] lg:text-[14px] text-gray-500 mt-0.5">
          Easy contact with your mentor
        </p>
      </div>

      {/* Two-panel body */}
      <div
        className="flex gap-3 md:gap-4 lg:gap-5"
        style={{ height: "calc(100vh - 180px)", minHeight: 460 }}
      >
        {/* ── Contact list ──────────────────────────────────────────
            < 768 px : full-width, only when no chat is open
              768 px : 220 px fixed sidebar
             1024 px : 260 px
             1280 px : 300 px
        ──────────────────────────────────────────────────────────── */}
        <div
          className={`
          bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden
          w-full md:w-[220px] lg:w-[260px] xl:w-[300px] md:shrink-0
          ${isMobileListView ? "flex" : "hidden md:flex"}
        `}
        >
          <div className="p-3 md:p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
              <input
                type="text"
                placeholder="Search by name"
                className="flex-1 text-[12px] md:text-[13px] text-gray-700 bg-transparent outline-none placeholder-gray-400 min-w-0"
              />
              <Search size={15} className="text-gray-400 shrink-0" />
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

        {/* ── Chat window ───────────────────────────────────────────
            < 768 px : full-width, only when a contact is selected
              768 px : flex-1 (takes remaining space beside 220px list)
        ──────────────────────────────────────────────────────────── */}
        <div
          className={`
          bg-white rounded-2xl border border-gray-200 flex flex-col overflow-hidden flex-1 min-w-0
          ${!isMobileListView ? "flex" : "hidden md:flex"}
        `}
        >
          {activeContact ? (
            <>
              {/* Chat header */}
              <div className="flex items-center gap-3 px-4 md:px-5 py-3 md:py-4 border-b border-gray-100 shrink-0">
                <button
                  className="md:hidden p-1 -ml-1 text-gray-500 hover:text-gray-700 transition-colors shrink-0"
                  onClick={() => setSelectedId(null)}
                >
                  <ArrowLeft size={20} />
                </button>
                <img
                  src={activeContact.avatar}
                  alt={activeContact.name}
                  className="w-9 h-9 rounded-full object-cover shrink-0"
                />
                <span className="text-[14px] md:text-[15px] lg:text-[16px] font-semibold text-gray-900 truncate">
                  {activeContact.name}
                </span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 md:px-5 py-4 space-y-4">
                {MESSAGES.map((msg) => (
                  <MessageBubble key={msg.id} msg={msg} />
                ))}
              </div>

              {/* Input bar */}
              <div className="flex items-center gap-2 px-3 md:px-4 py-3 border-t border-gray-100 shrink-0">
                <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors shrink-0">
                  <Paperclip size={17} />
                </button>
                <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors shrink-0">
                  <LayoutGrid size={17} />
                </button>
                <div className="flex-1 flex items-center border border-gray-200 rounded-xl px-3 md:px-4 py-2 gap-2 min-w-0">
                  <input
                    type="text"
                    placeholder="Send quick messages"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 text-[12px] md:text-[13px] lg:text-[14px] text-gray-700 bg-transparent outline-none placeholder-gray-400 min-w-0"
                  />
                  <button className="text-blue-500 hover:text-blue-600 transition-colors shrink-0">
                    <Send size={17} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 text-[13px]">
              Select a contact to start chatting
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
