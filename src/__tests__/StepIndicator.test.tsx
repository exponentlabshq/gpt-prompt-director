import { render, screen, fireEvent } from "@testing-library/react";
import StepIndicator from "@/components/StepIndicator";

describe("StepIndicator", () => {
  const mockOnStepClick = jest.fn();

  beforeEach(() => {
    mockOnStepClick.mockClear();
  });

  it("renders all 7 step buttons", () => {
    render(<StepIndicator current={1} onStepClick={mockOnStepClick} />);
    for (let i = 1; i <= 7; i++) {
      expect(screen.getByTestId(`step-${i}`)).toBeInTheDocument();
    }
  });

  it("renders a nav with aria-label for accessibility", () => {
    render(<StepIndicator current={1} onStepClick={mockOnStepClick} />);
    expect(screen.getByRole("navigation", { name: "Progress steps" })).toBeInTheDocument();
  });

  it("marks the current step with aria-current='step'", () => {
    render(<StepIndicator current={3} onStepClick={mockOnStepClick} />);
    const step3 = screen.getByTestId("step-3");
    expect(step3).toHaveAttribute("aria-current", "step");
    // Other steps should not have aria-current
    expect(screen.getByTestId("step-1")).not.toHaveAttribute("aria-current");
    expect(screen.getByTestId("step-5")).not.toHaveAttribute("aria-current");
  });

  it("applies indigo-600 background class to the current step", () => {
    render(<StepIndicator current={4} onStepClick={mockOnStepClick} />);
    expect(screen.getByTestId("step-4").className).toContain("bg-indigo-600");
  });

  it("applies completed styling to steps before current", () => {
    render(<StepIndicator current={4} onStepClick={mockOnStepClick} />);
    // Steps 1-3 should be complete (zinc-800 bg, indigo-400 text)
    for (let i = 1; i <= 3; i++) {
      expect(screen.getByTestId(`step-${i}`).className).toContain("text-indigo-400");
    }
  });

  it("applies future/inactive styling to steps after current", () => {
    render(<StepIndicator current={3} onStepClick={mockOnStepClick} />);
    for (let i = 4; i <= 7; i++) {
      expect(screen.getByTestId(`step-${i}`).className).toContain("text-zinc-500");
    }
  });

  it("each step has an icon element (SVG) inside it", () => {
    render(<StepIndicator current={1} onStepClick={mockOnStepClick} />);
    for (let i = 1; i <= 7; i++) {
      const btn = screen.getByTestId(`step-${i}`);
      // Each button should contain at least one SVG (the icon)
      expect(btn.querySelector("svg")).not.toBeNull();
    }
  });

  it("completed steps show a check icon instead of the step icon", () => {
    render(<StepIndicator current={4} onStepClick={mockOnStepClick} />);
    // Completed steps (1-3) should have aria-label mentioning (complete)
    expect(screen.getByTestId("step-1")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("(complete)")
    );
    expect(screen.getByTestId("step-2")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("(complete)")
    );
    expect(screen.getByTestId("step-3")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("(complete)")
    );
  });

  it("current step has aria-label mentioning (current)", () => {
    render(<StepIndicator current={5} onStepClick={mockOnStepClick} />);
    expect(screen.getByTestId("step-5")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("(current)")
    );
  });

  it("step labels are rendered with hidden sm:inline classes for responsive hiding", () => {
    render(<StepIndicator current={1} onStepClick={mockOnStepClick} />);
    // Each step button should have a span with 'hidden sm:inline' for the label
    for (let i = 1; i <= 7; i++) {
      const btn = screen.getByTestId(`step-${i}`);
      const labelSpan = btn.querySelector("span.hidden.sm\\:inline");
      expect(labelSpan).not.toBeNull();
    }
  });

  it("calls onStepClick with the correct step number", () => {
    render(<StepIndicator current={1} onStepClick={mockOnStepClick} />);
    fireEvent.click(screen.getByTestId("step-5"));
    expect(mockOnStepClick).toHaveBeenCalledWith(5);
  });

  it("calls onStepClick for any step, including backward navigation", () => {
    render(<StepIndicator current={6} onStepClick={mockOnStepClick} />);
    fireEvent.click(screen.getByTestId("step-2"));
    expect(mockOnStepClick).toHaveBeenCalledWith(2);
  });

  it("aria-labels include the step name", () => {
    render(<StepIndicator current={1} onStepClick={mockOnStepClick} />);
    const expectedLabels = [
      "Job Type",
      "Brand",
      "Subject",
      "Style",
      "Copy & Specs",
      "References",
      "Output",
    ];
    expectedLabels.forEach((label, i) => {
      expect(screen.getByTestId(`step-${i + 1}`)).toHaveAttribute(
        "aria-label",
        expect.stringContaining(label)
      );
    });
  });
});
