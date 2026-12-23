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
        <h1 className="text-heading-sm font-extrabold text-very-dark-blue md:text-heading">
          Notifications
        </h1>
        <UnreadBadge count={unreadCount} />
      </div>
      <button
        type="button"
        aria-disabled={unreadCount === 0 || undefined}
        onClick={onMarkAllRead}
        className="relative after:absolute after:-inset-3.5 not-aria-disabled:hover:text-blue aria-disabled:cursor-not-allowed motion-safe:transition-colors md:text-body"
      >
        Mark all as read
      </button>
    </header>
  );
}
