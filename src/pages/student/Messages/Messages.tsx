import { useState, useEffect } from "react";
import ChatSidebar, { Contact } from "./components/ChatSidebar";
import ChatArea from "./components/ChatArea";

// Dummy data
const MOCK_CONTACTS: Contact[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    role: "Programming",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    id: "2",
    name: "Marvin McKinney",
    role: "Piano",
    avatar: "https://i.pravatar.cc/150?u=marvin",
  },
  {
    id: "3",
    name: "Theresa Webb",
    role: "User",
    avatar: "https://i.pravatar.cc/150?u=theresa",
  },
  {
    id: "4",
    name: "Darrell Steward",
    role: "Seller",
    avatar: "https://i.pravatar.cc/150?u=darrell",
  },
];

export default function MessagesPage() {
  const [activeContactId, setActiveContactId] = useState<string | null>(null);

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      setActiveContactId(MOCK_CONTACTS[0].id);
    }
  }, []);

  const isListView = activeContactId === null;

  const handleSelectContact = (id: string) => {
    setActiveContactId(id);
  };

  const activeContact = MOCK_CONTACTS.find((c) => c.id === activeContactId) || null;

  return (
    <div className="w-full flex flex-col h-[calc(100vh-100px)] lg:h-[calc(100vh-40px)] min-h-[500px] overflow-hidden">
      {/* Header - Hidden on Mobile/Tablet when chat is open */}
      <div className={`mb-4 lg:mb-6 shrink-0 ${!isListView ? "hidden lg:block" : "block"}`}>
        <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#111827] mb-1 sm:mb-2">
          Messages
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#6B7280]">
          Easy contact with your mentor
        </p>
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 flex gap-0 lg:gap-6 overflow-hidden min-h-0">
        {/* Left Sidebar - Chat List */}
        <div 
          className={`
            w-full lg:w-[320px] xl:w-[380px] shrink-0
            ${isListView ? "flex flex-col h-full" : "hidden lg:flex lg:flex-col lg:h-full"}
          `}
        >
          <ChatSidebar
            contacts={MOCK_CONTACTS}
            activeContactId={activeContactId || ""}
            onSelectContact={handleSelectContact}
            className="flex-1 overflow-hidden"
          />
        </div>

        {/* Right Area - Chat Window */}
        <div 
          className={`
            flex-1 min-w-0 flex flex-col h-full overflow-hidden
            ${!isListView ? "flex" : "hidden lg:flex"}
          `}
        >
          <ChatArea
            contact={activeContact}
            onBack={() => setActiveContactId(null)}
            className="flex-1 h-full"
          />
        </div>
      </div>
    </div>
  );
}
