import type { StaticImageData } from "next/image";

type NotificationBase = {
  id: string;
  person: string;
  avatar: StaticImageData;
  time: string;
  unread: boolean;
};

export type NotificationEntry = NotificationBase &
  (
    | { kind: "reaction"; post: string }
    | { kind: "follow" }
    | { kind: "join" | "leave"; group: string }
    | { kind: "message"; message: string }
    | { kind: "comment"; picture: StaticImageData; pictureAlt: string }
  );
