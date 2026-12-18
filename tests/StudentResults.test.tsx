import { expect, jest, test } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import { fireEvent, render, screen } from "@testing-library/react";

jest.mock("../src/pages/projectReview.css", () => ({}));

import StudentResults from "../src/pages/StudentResults";

test("renders summary metrics, podium leaders, and supports search and tab switching", () => {
    const { container } = render(<StudentResults />);

    expect(
        screen.getByRole("heading", { name: "Student Project Evaluation & Review Results" }),
    ).toBeInTheDocument();
    expect(screen.getByText("17")).toBeInTheDocument();
    expect(screen.getByText("38")).toBeInTheDocument();
    expect(screen.getByText(/38\.3/)).toBeInTheDocument();

    // Top-scoring students appear on leaderboard
    expect(screen.getAllByText("Nithyashree").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Saheel Mohanty").length).toBeGreaterThan(0);

    // Personal email addresses from the sheet are not exposed publicly
    expect(container.textContent).not.toContain("@gmail.com");

    // Search filters students
    const searchInput = screen.getByPlaceholderText("Search student, roll no, team…");
    fireEvent.change(searchInput, { target: { value: "Santhosh" } });
    expect(screen.getByText("Santhosh S")).toBeInTheDocument();
    expect(screen.queryByText("Nithyashree")).not.toBeInTheDocument();

    // Switch to Team Results tab
    fireEvent.change(searchInput, { target: { value: "" } });
    fireEvent.click(screen.getByRole("tab", { name: /Team Results/i }));
    expect(screen.getByText("Toystory")).toBeInTheDocument();
    expect(screen.getByText("Quiz App")).toBeInTheDocument();
});
