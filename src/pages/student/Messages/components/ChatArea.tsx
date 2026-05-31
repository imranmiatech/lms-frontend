import { Paperclip, Image as ImageIcon, Send, ArrowLeft } from "lucide-react";
import type { Contact } from "./ChatSidebar";
import { useRef } from "react";

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isSentByMe: boolean;
}

interface ChatAreaProps {
  contact: Contact | null;
  onBack: () => void;
  className?: string;
}

export default function ChatArea({
  contact,
  onBack,
  className = "",
}: ChatAreaProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "file" | "image") => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`Dummy ${type} upload: Selected "${file.name}" (${(file.size / 1024).toFixed(1)} KB)`);
    }
  };
  // Mock messages
  const messages: Message[] = [
    {
      id: "1",
      text: "I want to meet with you ! If you free next Sunday.",
      timestamp: "14/06/2025 | 2:06 Pm",
      isSentByMe: false,
    },
    {
      id: "2",
      text: "Yes. full of free just for your ? just tell me place name?",
      timestamp: "14/06/2025 | 2:10 Pm",
      isSentByMe: true,
    },
    {
      id: "3",
      text: "Where you will want to go every time",
      timestamp: "14/06/2025 | 2:35 Pm",
      isSentByMe: false,
    },
    {
      id: "4",
      text: "Yes. I love this place & also you after meet that time.",
      timestamp: "14/06/2025 | 2:40 Pm",
      isSentByMe: true,
    },
  ];

  if (!contact) {
    return (
      <div
        className={`bg-white rounded-2xl border border-gray-100 flex items-center justify-center h-full ${className}`}
      >
        <p className="text-gray-400">Select a contact to start messaging</p>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 flex flex-col h-full overflow-hidden ${className}`}
    >
      {/* Chat Header */}
      <div className="px-5 py-4 sm:py-5 border-b border-gray-100 flex items-center gap-4 shrink-0">
        <button
          onClick={onBack}
          className="lg:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0">
            <img
              src={contact.avatar}
              alt={contact.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-[17px] sm:text-[18px] font-semibold text-[#374151]">
            {contact.name}
          </h2>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-6 flex flex-col gap-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col w-full max-w-[85%] sm:max-w-[70%] ${
              msg.isSentByMe ? "self-end items-end" : "self-start items-start"
            }`}
          >
            <div className="px-4 py-3 sm:px-5 sm:py-4 rounded-[12px] border border-gray-100 bg-white shadow-sm w-full">
              <p className="text-[14px] sm:text-[15px] text-[#374151] leading-relaxed">
                {msg.text}
              </p>
            </div>
            <span className="text-[11px] sm:text-[12px] text-gray-400 mt-2 px-1">
              {msg.timestamp}
            </span>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 sm:p-6 shrink-0 bg-white">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Attach Button */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={(e) => handleFileChange(e, "file")} 
            className="hidden" 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center border border-[#8C7A6C] rounded-xl hover:bg-gray-50 transition-colors shrink-0 text-[#8C7A6C]"
            title="Attach file"
          >
            <Paperclip size={20} strokeWidth={2} />
          </button>

          {/* Image Button */}
          <input 
            type="file" 
            accept="image/*"
            ref={imageInputRef} 
            onChange={(e) => handleFileChange(e, "image")} 
            className="hidden" 
          />
          <button 
            onClick={() => imageInputRef.current?.click()}
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center border border-[#8C7A6C] rounded-xl hover:bg-gray-50 transition-colors shrink-0 text-[#8C7A6C]"
            title="Upload image"
          >
            <ImageIcon size={20} strokeWidth={2} />
          </button>

          {/* Text Input */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Send quick messages"
              className="w-full h-10 sm:h-12 pl-4 sm:pl-5 pr-12 rounded-xl border border-gray-200 text-[14px] sm:text-[15px] text-gray-700 focus:outline-none focus:border-gray-300 transition-colors placeholder:text-gray-500"
            />
            <button className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-[#4A6F35] hover:opacity-80 transition-opacity">
              <Send size={20} strokeWidth={2.5} className="rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
