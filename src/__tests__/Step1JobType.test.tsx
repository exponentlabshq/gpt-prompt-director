import { render, screen, fireEvent } from "@testing-library/react";
import Step1JobType from "@/components/steps/Step1JobType";
import { defaultBrief } from "@/lib/defaults";
import { ASSET_TYPES, CHANNELS } from "@/lib/defaults";
import { CreativeBrief } from "@/lib/types";

describe("Step1JobType", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it("renders the step heading", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    expect(screen.getByText("What are you building?")).toBeInTheDocument();
  });

  it("renders all 4 job type cards", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    expect(screen.getByText("Generate new image")).toBeInTheDocument();
    expect(screen.getByText("Edit existing image")).toBeInTheDocument();
    expect(screen.getByText("Campaign asset set")).toBeInTheDocument();
    expect(screen.getByText("Prompt variants")).toBeInTheDocument();
  });

  it("highlights the selected job type", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    // Default is "generate"
    const generateBtn = screen.getByText("Generate new image").closest("button");
    expect(generateBtn?.className).toContain("border-indigo-500");
  });

  it("calls onChange with correct job_type when clicking a card", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    fireEvent.click(screen.getByText("Edit existing image"));
    expect(mockOnChange).toHaveBeenCalledWith(
      expect.objectContaining({ job_type: "edit" })
    );
  });

  // --- Asset type: uses ResponsiveSelect ---

  it("renders a mobile select for Asset type", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const select = screen.getByTestId("select-asset-type") as HTMLSelectElement;
    expect(select).toBeInTheDocument();
    expect(select.tagName).toBe("SELECT");
  });

  it("Asset type select contains all asset type options", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const select = screen.getByTestId("select-asset-type") as HTMLSelectElement;
    ASSET_TYPES.forEach((at) => {
      expect(select.querySelector(`option[value="${at}"]`)).not.toBeNull();
    });
  });

  it("Asset type chip container exists for desktop", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const chips = screen.getByTestId("chips-asset-type");
    expect(chips).toBeInTheDocument();
    expect(chips.className).toContain("hidden");
    expect(chips.className).toContain("md:flex");
  });

  it("selecting Asset type from dropdown fires onChange", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const select = screen.getByTestId("select-asset-type");
    fireEvent.change(select, { target: { value: "Hero banner" } });
    expect(mockOnChange).toHaveBeenCalledWith(
      expect.objectContaining({
        objective: expect.objectContaining({ asset_type: "Hero banner" }),
      })
    );
  });

  it("clicking an Asset type chip fires onChange", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const chips = screen.getByTestId("chips-asset-type");
    const btn = Array.from(chips.querySelectorAll("button")).find(
      (b) => b.textContent === "Social media ad"
    );
    fireEvent.click(btn!);
    expect(mockOnChange).toHaveBeenCalledWith(
      expect.objectContaining({
        objective: expect.objectContaining({ asset_type: "Social media ad" }),
      })
    );
  });

  it("Asset type reflects the current value in the select", () => {
    const brief: CreativeBrief = {
      ...defaultBrief,
      objective: { ...defaultBrief.objective, asset_type: "Email header" },
    };
    render(<Step1JobType brief={brief} onChange={mockOnChange} />);
    const select = screen.getByTestId("select-asset-type") as HTMLSelectElement;
    expect(select.value).toBe("Email header");
  });

  // --- Channel / placement: uses ResponsiveSelect ---

  it("renders a mobile select for Channel / placement", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const select = screen.getByTestId(
      "select-channel-placement"
    ) as HTMLSelectElement;
    expect(select).toBeInTheDocument();
    expect(select.tagName).toBe("SELECT");
  });

  it("Channel select contains all channel options", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const select = screen.getByTestId(
      "select-channel-placement"
    ) as HTMLSelectElement;
    CHANNELS.forEach((ch) => {
      expect(select.querySelector(`option[value="${ch}"]`)).not.toBeNull();
    });
  });

  it("Channel chip container exists for desktop", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const chips = screen.getByTestId("chips-channel-placement");
    expect(chips).toBeInTheDocument();
    expect(chips.className).toContain("hidden");
    expect(chips.className).toContain("md:flex");
  });

  it("selecting Channel from dropdown fires onChange", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    const select = screen.getByTestId("select-channel-placement");
    fireEvent.change(select, { target: { value: "Instagram feed" } });
    expect(mockOnChange).toHaveBeenCalledWith(
      expect.objectContaining({
        objective: expect.objectContaining({ channel: "Instagram feed" }),
      })
    );
  });

  it("Channel reflects the current value in the select", () => {
    const brief: CreativeBrief = {
      ...defaultBrief,
      objective: { ...defaultBrief.objective, channel: "Email" },
    };
    render(<Step1JobType brief={brief} onChange={mockOnChange} />);
    const select = screen.getByTestId(
      "select-channel-placement"
    ) as HTMLSelectElement;
    expect(select.value).toBe("Email");
  });

  // --- Text inputs still work ---

  it("renders business goal textarea", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    expect(
      screen.getByPlaceholderText(/Drive clicks for a new product launch/)
    ).toBeInTheDocument();
  });

  it("renders target audience input", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    expect(
      screen.getByPlaceholderText(/Design-conscious millennials/)
    ).toBeInTheDocument();
  });

  it("renders desired response input", () => {
    render(<Step1JobType brief={defaultBrief} onChange={mockOnChange} />);
    expect(
      screen.getByPlaceholderText(/Feel aspirational/)
    ).toBeInTheDocument();
  });
});
