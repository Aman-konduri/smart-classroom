import { Inbox } from "lucide-react";
export default function EmptyState({ title, children }) {
  return (
    <div className="empty">
      <Inbox size={32} />
      <h3>{title}</h3>
      {children}
    </div>
  );
}
