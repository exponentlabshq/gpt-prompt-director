import { render, screen, fireEvent } from "@testing-library/react";
import ResponsiveSelect from "@/components/ResponsiveSelect";

const OPTIONS = ["Apple", "Banana", "Cherry"];

describe("ResponsiveSelect", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it("renders the label text", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    expect(screen.getByText("Fruit")).toBeInTheDocument();
  });

  // --- Mobile select dropdown ---

  it("renders a native select element with aria-label", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    const select = screen.getByTestId("select-fruit");
    expect(select).toBeInTheDocument();
    expect(select.tagName).toBe("SELECT");
    expect(select).toHaveAttribute("aria-label", "Fruit");
  });

  it("renders a default placeholder option in the select", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
        placeholder="Pick a fruit…"
      />
    );
    const select = screen.getByTestId("select-fruit") as HTMLSelectElement;
    const firstOption = select.querySelector("option");
    expect(firstOption).toHaveTextContent("Pick a fruit…");
    expect(firstOption).toHaveValue("");
  });

  it("select contains all options", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    const select = screen.getByTestId("select-fruit") as HTMLSelectElement;
    const optionElements = select.querySelectorAll("option");
    // +1 for the placeholder option
    expect(optionElements.length).toBe(OPTIONS.length + 1);
    OPTIONS.forEach((opt) => {
      expect(select.querySelector(`option[value="${opt}"]`)).not.toBeNull();
    });
  });

  it("select reflects the current value", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value="Banana"
        onChange={mockOnChange}
      />
    );
    const select = screen.getByTestId("select-fruit") as HTMLSelectElement;
    expect(select.value).toBe("Banana");
  });

  it("fires onChange when a select option is chosen", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    const select = screen.getByTestId("select-fruit");
    fireEvent.change(select, { target: { value: "Cherry" } });
    expect(mockOnChange).toHaveBeenCalledWith("Cherry");
  });

  it("mobile select is hidden on md+ via 'md:hidden' class", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    const selectWrapper = screen.getByTestId("select-fruit").parentElement;
    expect(selectWrapper?.className).toContain("md:hidden");
  });

  // --- Desktop chips ---

  it("renders chip buttons for each option", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    const chipsContainer = screen.getByTestId("chips-fruit");
    expect(chipsContainer).toBeInTheDocument();
    OPTIONS.forEach((opt) => {
      expect(chipsContainer.querySelector(`button`)).not.toBeNull();
    });
    // Verify all option text is present in chips
    const buttons = chipsContainer.querySelectorAll("button");
    const buttonTexts = Array.from(buttons).map((b) => b.textContent);
    OPTIONS.forEach((opt) => {
      expect(buttonTexts).toContain(opt);
    });
  });

  it("chips container is hidden on mobile via 'hidden md:flex' classes", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    const chipsContainer = screen.getByTestId("chips-fruit");
    expect(chipsContainer.className).toContain("hidden");
    expect(chipsContainer.className).toContain("md:flex");
  });

  it("selected chip gets indigo-600 styling", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value="Apple"
        onChange={mockOnChange}
      />
    );
    const chipsContainer = screen.getByTestId("chips-fruit");
    const buttons = chipsContainer.querySelectorAll("button");
    const appleBtn = Array.from(buttons).find(
      (b) => b.textContent === "Apple"
    );
    expect(appleBtn?.className).toContain("bg-indigo-600");
  });

  it("unselected chips get zinc-800 styling", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value="Apple"
        onChange={mockOnChange}
      />
    );
    const chipsContainer = screen.getByTestId("chips-fruit");
    const buttons = chipsContainer.querySelectorAll("button");
    const bananaBtn = Array.from(buttons).find(
      (b) => b.textContent === "Banana"
    );
    expect(bananaBtn?.className).toContain("bg-zinc-800");
  });

  it("clicking a chip fires onChange with the option value", () => {
    render(
      <ResponsiveSelect
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={mockOnChange}
      />
    );
    const chipsContainer = screen.getByTestId("chips-fruit");
    const buttons = chipsContainer.querySelectorAll("button");
    const cherryBtn = Array.from(buttons).find(
      (b) => b.textContent === "Cherry"
    );
    fireEvent.click(cherryBtn!);
    expect(mockOnChange).toHaveBeenCalledWith("Cherry");
  });

  // --- Label sanitization for data-testid ---

  it("sanitizes label with slashes for data-testid", () => {
    render(
      <ResponsiveSelect
        label="Channel / placement"
        options={["Web"]}
        value=""
        onChange={mockOnChange}
      />
    );
    expect(screen.getByTestId("select-channel-placement")).toBeInTheDocument();
    expect(screen.getByTestId("chips-channel-placement")).toBeInTheDocument();
  });
});
