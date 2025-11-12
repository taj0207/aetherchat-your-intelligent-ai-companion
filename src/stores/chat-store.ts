import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { chatService } from '@/lib/chat';
import type { SessionInfo, Message } from '../../worker/types';
import { generateTitle } from '@/lib/utils';
type ChatState = {
  sessions: SessionInfo[];
  activeSessionId: string | null;
  messages: Message[];
  streamingMessage: string;
  isLoading: boolean;
  isProcessingMessage: boolean;
  model: string;
  isSidebarOpen: boolean;
};
type ChatActions = {
  initialize: () => Promise<void>;
  loadSessions: () => Promise<void>;
  loadMessagesForSession: (sessionId: string) => Promise<void>;
  newSession: () => Promise<void>;
  switchSession: (sessionId: string) => void;
  deleteSession: (sessionId: string) => Promise<void>;
  sendMessage: (message: string) => Promise<void>;
  setModel: (model: string) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
};
const useChatStore = create<ChatState & ChatActions>()(
  immer((set, get) => ({
    sessions: [],
    activeSessionId: null,
    messages: [],
    streamingMessage: '',
    isLoading: true,
    isProcessingMessage: false,
    model: 'google-ai-studio/gemini-2.5-flash',
    isSidebarOpen: false,
    initialize: async () => {
      set({ isLoading: true });
      await get().loadSessions();
      const sessions = get().sessions;
      if (sessions.length > 0) {
        const latestSessionId = sessions[0].id;
        chatService.switchSession(latestSessionId);
        set({ activeSessionId: latestSessionId });
        await get().loadMessagesForSession(latestSessionId);
      } else {
        await get().newSession();
      }
      set({ isLoading: false });
    },
    loadSessions: async () => {
      const response = await chatService.listSessions();
      if (response.success && response.data) {
        set({ sessions: response.data });
      }
    },
    loadMessagesForSession: async (sessionId: string) => {
      chatService.switchSession(sessionId);
      const response = await chatService.getMessages();
      if (response.success && response.data) {
        set({ messages: response.data.messages, model: response.data.model });
      } else {
        set({ messages: [] });
      }
    },
    newSession: async () => {
      chatService.newSession();
      const newSessionId = chatService.getSessionId();
      const newSession: SessionInfo = {
        id: newSessionId,
        title: 'New Chat',
        createdAt: Date.now(),
        lastActive: Date.now(),
      };
      set((state) => {
        state.sessions.unshift(newSession);
        state.activeSessionId = newSessionId;
        state.messages = [];
        state.streamingMessage = '';
      });
    },
    switchSession: (sessionId: string) => {
      if (get().activeSessionId === sessionId) return;
      set({ activeSessionId: sessionId, messages: [], streamingMessage: '' });
      get().loadMessagesForSession(sessionId);
    },
    deleteSession: async (sessionId: string) => {
      const response = await chatService.deleteSession(sessionId);
      if (response.success) {
        await get().loadSessions();
        const sessions = get().sessions;
        if (get().activeSessionId === sessionId) {
          if (sessions.length > 0) {
            get().switchSession(sessions[0].id);
          } else {
            await get().newSession();
          }
        }
      }
    },
    sendMessage: async (messageContent: string) => {
      if (get().isProcessingMessage) return;
      set({ isProcessingMessage: true, streamingMessage: '' });
      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content: messageContent,
        timestamp: Date.now(),
      };
      set((state) => {
        state.messages.push(userMessage);
      });
      const activeSessionId = get().activeSessionId;
      const isNewSession = !get().sessions.some(s => s.id === activeSessionId);
      if (isNewSession && activeSessionId) {
        const title = generateTitle(messageContent);
        await chatService.createSession(title, activeSessionId, messageContent);
        await get().loadSessions();
      }
      await chatService.sendMessage(messageContent, get().model, (chunk) => {
        set((state) => {
          state.streamingMessage += chunk;
        });
      });
      if (activeSessionId) {
        await get().loadMessagesForSession(activeSessionId);
      }
      set({ isProcessingMessage: false, streamingMessage: '' });
    },
    setModel: (model: string) => {
      set({ model });
      chatService.updateModel(model);
    },
    toggleSidebar: () => {
      set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
    },
    setSidebarOpen: (isOpen: boolean) => {
      set({ isSidebarOpen: isOpen });
    },
  }))
);
export { useChatStore };