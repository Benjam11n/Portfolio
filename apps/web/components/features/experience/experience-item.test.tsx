import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { useMobileDetection } from "@/lib/hooks/utils/use-mobile-detection";

import { ExperienceItem } from "./experience-item";

vi.mock(import("@/lib/hooks/utils/use-mobile-detection"));

const mockExperience = {
  icon: "/company-logo.png",
  id: 1,
  name: "Test Company",
  points: [
    "Integrated **AI features** into the platform.",
    "improved performance by 50%.",
  ],
  pos: "Senior Developer",
  startDate: { month: 1 as const, year: 2023 },
};

const TEXT_INTEGRATED = /Integrated/;
const TEXT_IMPROVED = /improved performance by 50%/;

describe(ExperienceItem, () => {
  beforeEach(() => {
    vi.mocked(useMobileDetection).mockReturnValue(false);
  });

  it("renders experience details", () => {
    render(<ExperienceItem item={mockExperience} />);
    expect(screen.getByText("Test Company")).toBeDefined();
    expect(screen.getByText("Senior Developer")).toBeDefined();
    expect(screen.getByText("Jan 2023 - Present")).toBeDefined();
  });

  it("renders markdown points accurately", () => {
    render(<ExperienceItem item={mockExperience} />);

    // Check for bold text rendering
    const strongText = screen.getByText("AI features");
    expect(strongText.tagName).toBe("STRONG");

    // Check for normal text
    expect(screen.getByText(TEXT_INTEGRATED)).toBeDefined();
    expect(screen.getByText(TEXT_IMPROVED)).toBeDefined();
  });

  it("exposes list items only when expanded", async () => {
    render(<ExperienceItem item={mockExperience} />);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    await userEvent.click(screen.getByRole("button"));
    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(2);
  });

  it("updates aria-expanded when the card opens", async () => {
    const user = userEvent.setup();
    render(<ExperienceItem item={mockExperience} />);

    const button = screen.getByRole("button", { name: "Test Company" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
  });
});
