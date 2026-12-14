import { expect, test } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import { render, screen } from "@testing-library/react";

function ServiceSummary({
  title,
  featureCount,
}: {
  title: string;
  featureCount: number;
}) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{featureCount} features</p>
    </section>
  );
}

test("shows the service title and feature count", () => {
  render(<ServiceSummary title="Web Development" featureCount={2} />);

  expect(
    screen.getByRole("heading", { name: "Web Development" }),
  ).toBeInTheDocument();

  expect(screen.getByText("2 features")).toBeInTheDocument();
});
