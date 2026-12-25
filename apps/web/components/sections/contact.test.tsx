import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { EMAIL } from "@/lib/constants/socials";

import { Contact } from "./contact";

vi.mock(import("@vercel/analytics/react"), () => ({ track: vi.fn() }));

describe(Contact, () => {
  afterEach(() => vi.restoreAllMocks());

  it("copies the visible email address", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText");
    render(<Contact />);
    await user.click(
      screen.getByRole("button", { name: "Copy email address" })
    );
    await expect(
      screen.findByText("Email copied")
    ).resolves.toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(EMAIL);
  });

  it("keeps the email link usable when clipboard access fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new Error("Denied")
    );
    render(<Contact />);
    await user.click(
      screen.getByRole("button", { name: "Copy email address" })
    );
    await expect(
      screen.findByText(/copy it manually/)
    ).resolves.toBeInTheDocument();
    expect(screen.getByRole("link", { name: EMAIL })).toHaveAttribute(
      "href",
      `mailto:${EMAIL}`
    );
  });
});
