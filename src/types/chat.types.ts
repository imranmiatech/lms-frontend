// All types are derived from backend documentation: CHAT_SYSTEM_FRONTEND_DOCS.md

// User shape returned inside participants and message senders
export interface ChatUser {
  id: string;
  fullName: string;
  email: string;
  role: "STUDENT" | "TUTOR" | "ADMIN";
  profile?: {
    avatarUrl: string | null;
  } | null;
}

// A single participant in a conversation
export interface ConversationParticipant {
  id: string;
  conversationId: string;
  userId: string;
  joinedAt: string; // ISO datetime
  lastReadAt: string | null; // null means never read
  user: ChatUser;
}

// A single chat message
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  messageType: "TEXT" | "IMAGE" | "FILE";
  fileUrl: string | null;
  isEdited: boolean;
  isDeleted: boolean;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
  sender: ChatUser;
}

// A conversation (chat thread) object
export interface Conversation {
  id: string;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
  participants: ConversationParticipant[];
  messages: Message[]; // Usually just the last message in list view
  unreadCount?: number; // Provided in list view only
}

// Response shape for paginated messages
export interface MessagesPaginationResult {
  messages: Message[];
  hasMore: boolean;
  nextCursor: string | null; // Use this as `cursor` param for next request
}

// Standard backend API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
