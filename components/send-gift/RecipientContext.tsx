import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type Recipient = {
  id: string;
  name: string;
  phone?: string;
  color?: string;
  demo?: boolean;
};

export type ConversationEntry =
  | { id: string; createdAt: number; kind: "message"; sender: "you" | "demo"; text: string }
  | { id: string; createdAt: number; kind: "gift"; cardIds: string[] };

const RecipientContext = createContext<{
  recipient: Recipient | null;
  setRecipient: (recipient: Recipient) => void;
  conversations: Record<string, ConversationEntry[]>;
  addEntries: (recipientId: string, entries: ConversationEntry[]) => void;
} | null>(null);

export function RecipientProvider({ children }: { children: ReactNode }) {
  const [recipient, setRecipient] = useState<Recipient | null>(null);
  const [conversations, setConversations] = useState<Record<string, ConversationEntry[]>>({});

  function addEntries(recipientId: string, entries: ConversationEntry[]) {
    setConversations((previous) => ({
      ...previous,
      [recipientId]: [...(previous[recipientId] || []), ...entries],
    }));
  }

  return (
    <RecipientContext.Provider value={{ recipient, setRecipient, conversations, addEntries }}>
      {children}
    </RecipientContext.Provider>
  );
}

export function useRecipient() {
  const context = useContext(RecipientContext);
  if (!context) throw new Error("useRecipient must be used within RecipientProvider");
  return context;
}
