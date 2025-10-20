interface ChatBubbleProps {
  sender: 'user' | 'ai';
  text: string;
}

export const ChatBubble = ({ sender, text }: ChatBubbleProps) => {
  const isUser = sender === 'user';

  return (
    <div className={`chat-bubble-wrapper ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`chat-bubble ${isUser ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
        <p>{text}</p>
      </div>
    </div>
  );
};
