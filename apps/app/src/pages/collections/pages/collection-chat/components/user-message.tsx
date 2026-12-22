export const UserMessage = ({ text }: { text: string }) => (
  <div className="message-user">
    <div className="message-user-bubble">{text}</div>
  </div>
);
