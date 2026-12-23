import type { NotificationEntry } from "@/data";
import Link from "next/link";

type NotificationSentenceProps = {
  entry: NotificationEntry;
};

const ACTIONS: Record<NotificationEntry["kind"], string> = {
  reaction: "reacted to your recent post",
  follow: "followed you",
  join: "has joined your group",
  leave: "left the group",
  message: "sent you a private message",
  comment: "commented on your picture",
};

export default function NotificationSentence({
  entry,
}: NotificationSentenceProps) {
  return (
    <p className="pr-1">
      {entry.unread && <span className="sr-only">Unread: </span>}
      <Link
        href="/"
        className="mr-1 font-extrabold text-very-dark-blue hover:text-blue motion-safe:transition-colors"
      >
        {entry.person}
      </Link>{" "}
      <span className="has-[+a]:mr-1">{ACTIONS[entry.kind]}</span>
      {"post" in entry && (
        <>
          {" "}
          <Link
            href="/"
            className="font-bold hover:text-blue motion-safe:transition-colors md:font-extrabold"
          >
            {entry.post}
          </Link>
        </>
      )}
      {"group" in entry && (
        <>
          {" "}
          <Link
            href="/"
            className="font-bold text-blue hover:underline md:font-extrabold"
          >
            {entry.group}
          </Link>
        </>
      )}
      <span className="relative">
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1.5 size-2 -translate-y-1/3 rounded-full bg-red opacity-0 forced-color-adjust-none group-data-unread/row:opacity-100 motion-safe:transition-opacity motion-safe:duration-200"
        />
      </span>
    </p>
  );
}
