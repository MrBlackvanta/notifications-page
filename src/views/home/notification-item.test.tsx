import type { NotificationEntry } from "@/data";
import { NOTIFICATIONS } from "@/data";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import NotificationItem from "./notification-item";

function renderEntry(id: string, overrides: Partial<NotificationEntry> = {}) {
  const entry = NOTIFICATIONS.find((candidate) => candidate.id === id);
  if (!entry) throw new Error(`No notification with id ${id}`);

  render(
    <NotificationItem
      entry={{ ...entry, ...overrides } as NotificationEntry}
    />,
  );
  return screen.getByRole("listitem");
}

describe("NotificationItem", () => {
  it.each([
    [
      "mark-webber-reaction",
      "Unread: Mark Webber reacted to your recent post My first tournament today!1m ago",
    ],
    ["angela-gray-follow", "Unread: Angela Gray followed you5m ago"],
    [
      "jacob-thompson-join",
      "Unread: Jacob Thompson has joined your group Chess Club1 day ago",
    ],
    [
      "kimberly-smith-comment",
      "Kimberly Smith commented on your picture1 week ago",
    ],
    ["anna-kim-leave", "Anna Kim left the group Chess Club2 weeks ago"],
  ])("reads %s as one sentence and its time", (id, text) => {
    expect(renderEntry(id).textContent).toBe(text);
  });

  it.each([
    ["mark-webber-reaction", ["Mark Webber", "My first tournament today!"]],
    ["angela-gray-follow", ["Angela Gray"]],
    ["jacob-thompson-join", ["Jacob Thompson", "Chess Club"]],
    [
      "kimberly-smith-comment",
      ["Kimberly Smith", "Your picture of a girl thinking over a chess board"],
    ],
  ])("names every link in %s", (id, names) => {
    const links = within(renderEntry(id)).getAllByRole("link");

    expect(links).toHaveLength(names.length);
    names.forEach((name, index) =>
      expect(links[index]).toHaveAccessibleName(name),
    );
  });

  it("introduces a private message, then opens it from its full text", () => {
    const row = renderEntry("rizky-hasanuddin-message");

    expect(row).toHaveTextContent(
      /^Rizky Hasanuddin sent you a private message5 days agoHello, /,
    );
    expect(
      within(row).getByRole("link", { name: /^Hello, thanks .* my game\.$/ }),
    ).toBeInTheDocument();
  });

  it("leaves the avatar out of the accessibility tree", () => {
    const row = renderEntry("angela-gray-follow");

    expect(within(row).queryByRole("img")).not.toBeInTheDocument();
  });

  it("drops the unread marker once the notification is read", () => {
    const row = renderEntry("mark-webber-reaction", { unread: false });

    expect(row).not.toHaveTextContent("Unread");
    expect(row).not.toHaveAttribute("data-unread");
  });
});
