
import { Search } from "lucide-react";

export interface Contact {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

interface ChatSidebarProps {
  contacts: Contact[];
  activeContactId: string;
  onSelectContact: (id: string) => void;
  className?: string;
}

export default function ChatSidebar({
  contacts,
  activeContactId,
  onSelectContact,
  className = "",
}: ChatSidebarProps) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 flex flex-col h-full overflow-hidden ${className}`}>
      {/* Search Bar */}
      <div className="p-4 sm:p-5">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name"
            className="w-full pl-4 pr-10 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg text-[14px] text-gray-700 focus:outline-none focus:border-gray-300 transition-colors placeholder:text-gray-400"
          />
          <Search
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />
        </div>
      </div>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-5 pb-5 space-y-3">
        {contacts.map((contact) => {
          const isActive = contact.id === activeContactId;
          return (
            <button
              key={contact.id}
              onClick={() => onSelectContact(contact.id)}
              className={`w-full flex items-center gap-4 p-3.5 sm:p-4 rounded-xl transition-all text-left ${
                isActive
                  ? "bg-[#F5F9EF] border border-transparent"
                  : "bg-white border border-gray-200 hover:border-gray-300"
              }`}
            >
              {/* Avatar */}
              <div className="w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-full overflow-hidden shrink-0">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col overflow-hidden">
                <span className="text-[15px] sm:text-[16px] font-medium text-[#111827] truncate">
                  {contact.name}
                </span>
                <span className="text-[13px] sm:text-[14px] text-gray-500 truncate">
                  {contact.role}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
