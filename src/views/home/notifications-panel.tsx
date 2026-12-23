"use client";

import { NOTIFICATIONS } from "@/data";
import { useState } from "react";
import NotificationItem from "./notification-item";
import PanelHeader from "./panel-header";

export default function NotificationsPanel() {
  const [entries, setEntries] = useState(NOTIFICATIONS);
  const unreadCount = entries.filter((entry) => entry.unread).length;

  const markAllRead = () =>
    setEntries((current) =>
      current.map((entry) => ({ ...entry, unread: false })),
    );

  return (
    <div className="px-4 pt-6 pb-7.25 md:mx-auto md:max-w-182.5 md:rounded-card md:bg-white md:px-7.5 md:pt-8.25 md:pb-0 md:shadow-card">
      <PanelHeader unreadCount={unreadCount} onMarkAllRead={markAllRead} />
      <ul className="mt-6 grid gap-2.5 md:mt-7.75 md:gap-2">
        {entries.map((entry) => (
          <NotificationItem key={entry.id} entry={entry} />
        ))}
      </ul>
    </div>
  );
}
