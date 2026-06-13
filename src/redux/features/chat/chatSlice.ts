import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ChatState {
  activeConversationId: string | null;
  typingUsers: { [conversationId: string]: string[] }; // users who are typing, tracks user IDs: { "conv1": ["userId1"] }
  onlineUsers: string[]; // List of user IDs who are online
}

const initialState: ChatState = {
  activeConversationId: null,
  typingUsers: {},
  onlineUsers: [],
};

export const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setActiveConversationId: (state, action: PayloadAction<string | null>) => {
      state.activeConversationId = action.payload;
    },
    
    // Call this when socket receives "userTyping" event
    addTypingUser: (
      state,
      action: PayloadAction<{ conversationId: string; userId: string; email?: string }>
    ) => {
      const { conversationId, userId } = action.payload;
      if (!state.typingUsers[conversationId]) {
        state.typingUsers[conversationId] = [];
      }
      if (!state.typingUsers[conversationId].includes(userId)) {
        state.typingUsers[conversationId].push(userId);
      }
    },

    // Call this when socket receives "userStoppedTyping" event
    removeTypingUser: (
      state,
      action: PayloadAction<{ conversationId: string; userId: string }>
    ) => {
      const { conversationId, userId } = action.payload;
      if (state.typingUsers[conversationId]) {
        state.typingUsers[conversationId] = state.typingUsers[
          conversationId
        ].filter((id) => id !== userId);
      }
    },
    
    // Can be used if you broadcast online/offline events
    setOnlineUsers: (state, action: PayloadAction<string[]>) => {
      state.onlineUsers = action.payload;
    },
  },
});

export const {
  setActiveConversationId,
  addTypingUser,
  removeTypingUser,
  setOnlineUsers,
} = chatSlice.actions;

export default chatSlice.reducer;
