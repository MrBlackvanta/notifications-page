import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Home from "./page";

describe("Home", () => {
  it("opens the outline with a single page heading inside the main landmark", () => {
    render(<Home />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name: "Notifications" }),
    );
  });
});
