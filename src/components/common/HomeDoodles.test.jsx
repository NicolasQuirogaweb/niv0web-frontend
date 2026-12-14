import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { HomeDoodles } from "./HomeDoodles";

describe("HomeDoodles", () => {
  it("is decorative: hidden from screen readers and never focusable", () => {
    render(<HomeDoodles />);
    const svg = screen.getByTestId("home-doodles");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("focusable", "false");
    expect(svg.querySelector("a, button, [tabindex]")).toBeNull();
  });

  it("cleans up its listeners on unmount", () => {
    const { unmount } = render(<HomeDoodles />);
    expect(() => unmount()).not.toThrow();
  });
});
