// __tests__/Dashboard.test.tsx
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Dashboard from "../../dashboard/page"
import { useSession } from "next-auth/react";

// --- Mock next-auth ---
jest.mock("next-auth/react", () => ({
  __esModule: true,
  ...jest.requireActual("next-auth/react"),
  useSession: jest.fn(),
  signOut: jest.fn(),
}));

// --- Mock next/navigation ---
jest.mock("next/navigation", () => ({
  __esModule: true,
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

// --- Mock JobCard ---
jest.mock("../../../component/jobCard", () => {
  return function MockJobCard(props: any) {
    return <div data-testid="job-card">{props.title || "Mock Job"}</div>;
  };
});

describe("Dashboard Page", () => {
  it("renders loading state", () => {
    (useSession as jest.Mock).mockReturnValue({ status: "loading" });

    render(<Dashboard />);
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  it("renders login state when unauthenticated", () => {
    (useSession as jest.Mock).mockReturnValue({ status: "unauthenticated" });

    render(<Dashboard />);
    expect(screen.getByText(/You are not logged in/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  it("renders jobs when authenticated", () => {
    (useSession as jest.Mock).mockReturnValue({
      status: "authenticated",
      data: { user: { name: "Test User" } },
    });

    render(<Dashboard />);

    // Heading
    expect(screen.getByText(/Opportunities/i)).toBeInTheDocument();

    // Jobs (mocked)
    const jobs = screen.getAllByTestId("job-card");
    expect(jobs.length).toBeGreaterThan(0);

    // Sorting dropdown
    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "Alphabetic" } });
    expect(select).toHaveValue("Alphabetic");
  });
});
