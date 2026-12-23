import UnreadBadge from "./unread-badge";

type PanelHeaderProps = {
  unreadCount: number;
  onMarkAllRead: () => void;
};

export default function PanelHeader({
  unreadCount,
  onMarkAllRead,
}: PanelHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-1 md:pl-0.5">
      <div className="flex items-center gap-2.25 md:gap-3">
        <h1 className="v-panel-title">Notifications</h1>
        <UnreadBadge count={unreadCount} />
      </div>
      <button
        type="button"
        aria-disabled={unreadCount === 0 || undefined}
        onClick={onMarkAllRead}
        className="v-panel-action aria-disabled:cursor-not-allowed"
      >
        Mark all as read
      </button>
    </header>
  );
}
