
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

describe("Todo List Application", () => {
  beforeEach(() => {
    render(<App />);
  });

  // Initial rendering
  it("should render the Todo List heading", () => {
    expect(
      screen.getByRole("heading", { name: /to do list/i })
    ).toBeInTheDocument();
  });

  it("should display initial tasks", () => {
    expect(screen.getByText("Finish React To-Do app")).toBeInTheDocument();
    expect(screen.getByText("Clean workspace")).toBeInTheDocument();
    expect(screen.getByText("Watch React Tutorial")).toBeInTheDocument();
    expect(screen.getByText("Solve one leetcode problem")).toBeInTheDocument();
  });

  // Add task
  it("should add a new task successfully", async () => {
    const user = userEvent.setup();

    const input = screen.getByPlaceholderText("Enter Todo here...");

    await user.type(input, "Learn React Testing");

    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByText("Learn React Testing")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("should not add an empty task", async () => {
    const user = userEvent.setup();
    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(alertMock).toHaveBeenCalledWith("please enter a valid task");
    expect(screen.getAllByRole("listitem")).toHaveLength(4);

    alertMock.mockRestore();
  });

  it("should not add a task containing invalid characters", async () => {
    const user = userEvent.setup();
    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

    await user.type(
      screen.getByPlaceholderText("Enter Todo here..."),
      "Learn React @#$"
    );

    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(alertMock).toHaveBeenCalledWith("please enter a valid task");

    alertMock.mockRestore();
  });

  // Delete task
  it("should delete a task when confirmed", async () => {
    const confirmMock = vi.spyOn(window, "confirm").mockReturnValue(true);

    await userEvent.click(
      screen.getAllByRole("button", { name: "Delete" })[0]
    );

    expect(
      screen.queryByText("Finish React To-Do app")
    ).not.toBeInTheDocument();

    confirmMock.mockRestore();
  });

  it("should not delete a task when cancelled", async () => {
    const confirmMock = vi.spyOn(window, "confirm").mockReturnValue(false);

    await userEvent.click(
      screen.getAllByRole("button", { name: "Delete" })[0]
    );

    expect(
      screen.getByText("Finish React To-Do app")
    ).toBeInTheDocument();

    confirmMock.mockRestore();
  });

  // Edit task
  it("should edit an existing task", async () => {
    const promptMock = vi
      .spyOn(window, "prompt")
      .mockReturnValue("Learn Advanced React");

    await userEvent.click(
      screen.getAllByRole("button", { name: "Edit" })[0]
    );

    expect(screen.getByText("Learn Advanced React")).toBeInTheDocument();

    promptMock.mockRestore();
  });

  // Complete task
  it("should mark a task as completed", async () => {
    const checkbox = screen.getAllByRole("checkbox")[0];

    await userEvent.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it("should mark a completed task as incomplete", async () => {
    const checkbox = screen.getAllByRole("checkbox")[0];

    await userEvent.click(checkbox);
    await userEvent.click(checkbox);

    expect(checkbox).not.toBeChecked();
  });
});
