import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import UnreadBadge from "./unread-badge";

describe("UnreadBadge", () => {
  it("draws the number from a custom property and reads it as text", () => {
    render(<UnreadBadge count={3} />);
    const [drawn, read] = screen.getByRole("status").children;

    expect(drawn).toHaveAttribute("aria-hidden", "true");
    expect(drawn).toHaveStyle({ "--count": "3" });
    expect(drawn).toBeEmptyDOMElement();
    expect(read).toHaveTextContent("3 unread");
  });

  it("sets aria-live itself, because Chromium gives output no live region", () => {
    render(<UnreadBadge count={3} />);

    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
  });

  it("announces the whole phrase, not just the changed digit", () => {
    const { rerender } = render(<UnreadBadge count={3} />);
    rerender(<UnreadBadge count={0} />);

    expect(screen.getByText("0 unread").childNodes).toHaveLength(1);
  });
});
