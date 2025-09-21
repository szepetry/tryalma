import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { TextInput } from "../components/input/TextInput";

describe("TextInput", () => {
  it("renders with label", () => {
    render(<TextInput label="Email" name="email" />);
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
  });

  it("accepts user input", () => {
    render(<TextInput label="Name" name="name" />);
    const input = screen.getByPlaceholderText("Name");
    fireEvent.change(input, { target: { value: "Aryan" } });
    expect(input).toHaveValue("Aryan");
  });

  it("shows error message", () => {
    render(<TextInput label="Name" name="name" error="Required" />);
    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
