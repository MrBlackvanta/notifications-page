import angelaGray from "@/assets/avatars/avatar-angela-gray.webp";
import annaKim from "@/assets/avatars/avatar-anna-kim.webp";
import jacobThompson from "@/assets/avatars/avatar-jacob-thompson.webp";
import kimberlySmith from "@/assets/avatars/avatar-kimberly-smith.webp";
import markWebber from "@/assets/avatars/avatar-mark-webber.webp";
import nathanPeterson from "@/assets/avatars/avatar-nathan-peterson.webp";
import rizkyHasanuddin from "@/assets/avatars/avatar-rizky-hasanuddin.webp";
import chess from "@/assets/image-chess.webp";
import type { NotificationEntry } from "./notifications.types";

export const NOTIFICATIONS: NotificationEntry[] = [
  {
    id: "mark-webber-reaction",
    kind: "reaction",
    person: "Mark Webber",
    avatar: markWebber,
    post: "My first tournament today!",
    time: "1m ago",
    unread: true,
  },
  {
    id: "angela-gray-follow",
    kind: "follow",
    person: "Angela Gray",
    avatar: angelaGray,
    time: "5m ago",
    unread: true,
  },
  {
    id: "jacob-thompson-join",
    kind: "join",
    person: "Jacob Thompson",
    avatar: jacobThompson,
    group: "Chess Club",
    time: "1 day ago",
    unread: true,
  },
  {
    id: "rizky-hasanuddin-message",
    kind: "message",
    person: "Rizky Hasanuddin",
    avatar: rizkyHasanuddin,
    message:
      "Hello, thanks for setting up the Chess Club. I’ve been a member for a few weeks now and I’m already having lots of fun and improving my game.",
    time: "5 days ago",
    unread: false,
  },
  {
    id: "kimberly-smith-comment",
    kind: "comment",
    person: "Kimberly Smith",
    avatar: kimberlySmith,
    picture: chess,
    pictureAlt: "Your picture of a girl thinking over a chess board",
    time: "1 week ago",
    unread: false,
  },
  {
    id: "nathan-peterson-reaction",
    kind: "reaction",
    person: "Nathan Peterson",
    avatar: nathanPeterson,
    post: "5 end-game strategies to increase your win rate",
    time: "2 weeks ago",
    unread: false,
  },
  {
    id: "anna-kim-leave",
    kind: "leave",
    person: "Anna Kim",
    avatar: annaKim,
    group: "Chess Club",
    time: "2 weeks ago",
    unread: false,
  },
];
