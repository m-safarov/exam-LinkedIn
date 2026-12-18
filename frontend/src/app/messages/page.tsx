// OWNER: DEV 2 — Direct messaging and conversations page (/messages) stub.
// Branch: feature/messaging
// TODO (Dev 2):
//  - 'use client'; ?user=ID аз useSearchParams() → ҳамон суҳбатро кушоед (тугмаи «Message»-и Dev 1)
//  - messagesService.getConversations() → ConversationList
//  - MessageList: polling ҳар 3–5 с (setInterval + clearInterval)
// Компонентҳо: @/components/messages/MessagesHeader, ConversationList, ChatHeader, MessageList, MessageInput

export default function MessagesPage() {
  return (
    <section className="page">
      <h1>Messaging</h1>
      <p className="todo">TODO (DEV 2): Messaging</p>
    </section>
  );
}
