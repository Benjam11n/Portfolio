import { fireEvent, render, screen } from "@testing-library/react";
import Link from "next/link";

import { Button } from "./button";

describe(Button, () => {
  it("renders a clickable button with its accessible name", () => {
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByRole("button", { name: /click me/i }));

    expect(handleClick.mock.calls).toHaveLength(1);
  });

  it("renders as a child link when requested", () => {
    render(
      <Button asChild>
        <Link href="/link">Link Button</Link>
      </Button>
    );

    expect(screen.getByRole("link", { name: /link button/i })).toHaveAttribute(
      "href",
      "/link"
    );
  });

  it("respects the native disabled state", () => {
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        Save
      </Button>
    );
    const button = screen.getByRole("button", { name: "Save" });
    fireEvent.click(button);
    expect(button).toBeDisabled();
    expect(handleClick).not.toHaveBeenCalled();
  });
});
