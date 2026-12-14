import { expect, test } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import FaqSection from "../src/components/FaqSection";

// 1. Jest defines and runs the test.
test("opens the clicked FAQ and closes the previous one", async () => {
  const user = userEvent.setup();

  // 2. React Testing Library renders the real component into the test page.
  render(<FaqSection />);

  // 3. Find the question by its button label and click it.
  const question = screen.getByRole("button", {
    name: "Do you work with startups as well as enterprise teams?",
  });
  await user.click(question);

  // 4. Assert what the user sees after the click.
  expect(
    screen.getByText(/we partner with early-stage founders/i),
  ).toBeInTheDocument();
  expect(
    screen.queryByText(/most projects start within/i),
  ).not.toBeInTheDocument();
});
