import { render, screen, fireEvent } from "@testing-library/react";
import { TableHeaderCell } from "../components/layout/Table";

describe("TableHeaderCell", () => {
  it("renders sortable column with default arrow", () => {
    render(
      <table>
        <thead>
          <tr>
            <TableHeaderCell sortable>Name</TableHeaderCell>
          </tr>
        </thead>
      </table>
    );
    expect(screen.getByText("↕")).toBeInTheDocument();
  });

  it("renders asc arrow when active and sorted asc", () => {
    render(
      <table>
        <thead>
          <tr>
            <TableHeaderCell sortable sorted="asc" isActive>
              Name
            </TableHeaderCell>
          </tr>
        </thead>
      </table>
    );
    expect(screen.getByText("↑")).toBeInTheDocument();
  });

  it("fires onSort callback when clicked", () => {
    const handleSort = jest.fn();
    render(
      <table>
        <thead>
          <tr>
            <TableHeaderCell sortable onSort={handleSort}>
              Name
            </TableHeaderCell>
          </tr>
        </thead>
      </table>
    );
    fireEvent.click(screen.getByRole("button"));
    expect(handleSort).toHaveBeenCalled();
  });
});
