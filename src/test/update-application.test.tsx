import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { UpdateOverview } from "@/components/dashboard/UpdateOverview";

afterEach(cleanup);

describe("Applying sample updates", () => {
  it("prevents applying sample updates while Hermes and live sources are disconnected", () => {
    render(<UpdateOverview />);
    expect(screen.getByRole("button", { name: "Apply updates" })).toBeDisabled();
  });
});