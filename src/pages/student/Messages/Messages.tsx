import { useState } from "react";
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
  const [activeContactId, setActiveContactId] = useState<string>(MOCK_CONTACTS[0].id);
  // On mobile, if a contact is selected, we show the chat area. By default it's false so we show the list.
  const [showMobileChat, setShowMobileChat] = useState<boolean>(false);

  const handleSelectContact = (id: string) => {
    setActiveContactId(id);
    setShowMobileChat(true);
  };

  const activeContact = MOCK_CONTACTS.find((c) => c.id === activeContactId) || null;

  return (
    <div className="w-full flex flex-col h-full max-h-[800px]">
      {/* Header - Only visible when not in mobile chat view or always visible? */}
      {/* Based on typical designs, we keep it visible, but hide it on mobile chat view for max space */}
      <div className={`mb-6 sm:mb-8 shrink-0 ${showMobileChat ? "hidden md:block" : "block"}`}>
        <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#111827] mb-1 sm:mb-2">
          Messages
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#6B7280]">
          Easy contact with you mentor
        </p>
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
        {/* Left Sidebar - Chat List */}
        <ChatSidebar
          contacts={MOCK_CONTACTS}
          activeContactId={activeContactId}
          onSelectContact={handleSelectContact}
          className={`w-full md:w-[320px] lg:w-[380px] shrink-0 ${
            showMobileChat ? "hidden md:flex" : "flex"
          }`}
        />

        {/* Right Area - Chat Window */}
        <ChatArea
          contact={activeContact}
          onBack={() => setShowMobileChat(false)}
          className={`flex-1 ${
            !showMobileChat ? "hidden md:flex" : "flex"
          }`}
        />
      </div>
    </div>
  );
}
