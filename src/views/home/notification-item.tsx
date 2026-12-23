import type { NotificationEntry } from "@/data";
import Link from "next/link";
import NotificationSentence from "./notification-sentence";

type NotificationItemProps = {
  entry: NotificationEntry;
};

export default function NotificationItem({ entry }: NotificationItemProps) {
  return (
    <li
      data-unread={entry.unread || undefined}
      className="group/row relative flex items-start gap-3.25 rounded-row py-4 pr-3 pl-4 data-unread:bg-very-light-grayish-blue motion-safe:transition-colors motion-safe:duration-200 md:gap-4.75 md:px-5 md:pt-4.5 md:pb-4.25 md:text-body"
    >
      <img
        src={entry.avatar.src}
        width={entry.avatar.width}
        height={entry.avatar.height}
        alt=""
        className="size-9.75 shrink-0 rounded-full md:size-11.25"
      />
      <div className="min-w-0 grow">
        <NotificationSentence entry={entry} />
        <p className="mt-0.75 text-grayish-blue">{entry.time}</p>
        {entry.kind === "message" && (
          <Link
            href="/"
            className="mt-3 block rounded-message border border-light-grayish-blue-2 p-3.75 hover:bg-light-grayish-blue-1 motion-safe:transition-colors md:mb-0.75 md:px-4.75 md:py-4"
          >
            {entry.message}
          </Link>
        )}
      </div>
      {entry.kind === "comment" && (
        <Link
          href="/"
          className="shrink-0 rounded-thumbnail ring-light-grayish-blue-1 hover:ring-3 motion-safe:transition-shadow"
        >
          <img
            src={entry.picture.src}
            width={entry.picture.width}
            height={entry.picture.height}
            alt={entry.pictureAlt}
            className="size-9.75 md:size-11.25"
          />
        </Link>
      )}
    </li>
  );
}
