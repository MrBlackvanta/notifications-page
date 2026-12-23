import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";
import NotificationsPanel from "./notifications-panel";

const markAllButton = () =>
  screen.getByRole("button", { name: "Mark all as read" });

describe("NotificationsPanel", () => {
  it("opens with the three unread notifications counted", () => {
    render(<NotificationsPanel />);

    expect(screen.getByRole("status")).toHaveTextContent(/^3 unread$/);
    expect(markAllButton()).not.toHaveAttribute("aria-disabled");
  });

  it("lists the notifications newest first, unread ones marked in words", () => {
    render(<NotificationsPanel />);
    const rows = screen.getAllByRole("listitem").map((row) => row.textContent);

    expect(rows).toHaveLength(7);
    expect(rows.filter((text) => text.startsWith("Unread: "))).toEqual(
      rows.slice(0, 3),
    );
    expect(rows[0]).toContain("Mark Webber");
    expect(rows[6]).toContain("Anton Kim");
  });

  it("clears every unread marker when everything is marked as read", async () => {
    const user = userEvent.setup();
    render(<NotificationsPanel />);

    await user.click(markAllButton());

    expect(screen.getAllByRole("listitem")).toHaveLength(7);
    expect(screen.queryByText("Unread:")).not.toBeInTheDocument();
  });

  it("announces zero unread once everything is marked as read", async () => {
    const user = userEvent.setup();
    render(<NotificationsPanel />);

    await user.click(markAllButton());

    expect(screen.getByRole("status")).toHaveTextContent(/^0 unread$/);
  });

  it("keeps keyboard focus on the button when nothing is left to mark", async () => {
    const user = userEvent.setup();
    render(<NotificationsPanel />);

    markAllButton().focus();
    await user.keyboard("{Enter}");

    expect(markAllButton()).toHaveFocus();
    expect(markAllButton()).toHaveAttribute("aria-disabled", "true");
    expect(markAllButton()).toBeEnabled();
  });
});
