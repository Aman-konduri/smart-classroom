// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "../src/App";
import { session } from "../src/services/authService";
it("renders the protected workflow with room-scoped state", async () => {
  window.scrollTo = vi.fn();
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    width: 550,
    height: 240,
    top: 0,
    left: 0,
    right: 550,
    bottom: 240,
  });
  window.matchMedia = () => ({
    matches: false,
    addListener() {},
    removeListener() {},
  });
  HTMLCanvasElement.prototype.getContext = () => null;
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  globalThis.ResizeObserver = class {
    observe() {}
    disconnect() {}
    unobserve() {}
  };
  window.history.replaceState({}, "", "/control");
  const user = userEvent.setup();
  const button = (name) => screen.getByRole("button", { name });
  async function go(name, title) {
    await user.click(screen.getByRole("link", { name }));
    await screen.findByRole(
      "heading",
      { name: title, level: 1 },
      { timeout: 30000 },
    );
  }
  render(<App />);
  expect(window.location.pathname).toBe("/login");
  await user.click(button("Use Demo Credentials"));
  await user.click(button("Sign In"));
  await screen.findByText("Device control", {}, { timeout: 30000 });
  expect(session().role).toBe("teacher");
  await user.click(button("All OFF"));
  expect(
    screen.getByRole("switch", { name: "Fan 1" }).getAttribute("aria-checked"),
  ).toBe("false");
  await user.click(screen.getByRole("switch", { name: "Light 1" }));
  fireEvent.change(screen.getByLabelText(/Fan speed/), {
    target: { value: 5 },
  });
  await user.selectOptions(screen.getByLabelText("Classroom"), "cs302");
  await screen.findByText("Device control", {}, { timeout: 30000 });
  expect(
    screen.getByRole("switch", { name: "Fan 1" }).getAttribute("aria-checked"),
  ).toBe("true");
  await user.selectOptions(screen.getByLabelText("Classroom"), "cs301");
  await screen.findByText("Device control", {}, { timeout: 30000 });
  expect(screen.getByLabelText(/Fan speed/).value).toBe("5");
  await go("Overview", "Classroom overview");
  await go("Attendance", "Attendance");
  await user.selectOptions(screen.getByLabelText("Status"), "Late");
  expect(screen.getAllByRole("row")).toHaveLength(3);
  await user.click(button(/Student Name/));
  await user.type(screen.getByLabelText("Search students"), "zzz");
  expect(screen.getByText("No matching records")).toBeTruthy();
  await go("Energy", "Energy analytics");
  await user.click(button("Month"));
  expect(screen.getByText("Weekly comparison")).toBeTruthy();
  await go("Notices", "Notices");
  await user.click(button("Create notice"));
  await user.type(screen.getByLabelText("Title"), "Demo update");
  await user.type(screen.getByLabelText("Message"), "Study session");
  await user.click(button("Save notice"));
  await user.click(button("Pin Demo update"));
  await user.click(button("Edit Demo update"));
  await user.type(screen.getByLabelText("Title"), " II");
  await user.click(button("Save notice"));
  await user.click(button("Delete Demo update II"));
  await user.click(button("Delete"));
  expect(screen.queryByText("Demo update II")).toBeNull();
  await go("Settings", "Settings");
  const limit = screen.getByLabelText("Max classroom occupancy");
  fireEvent.change(limit, { target: { value: "0" } });
  await user.click(button("Save changes"));
  expect(screen.getByText(/Enter a whole number/)).toBeTruthy();
  await user.click(button("Reset"));
  expect(limit.value).toBe("60");
  await user.click(screen.getByRole("switch", { name: "Light theme" }));
  await user.click(button("Save changes"));
  expect(document.documentElement.dataset.theme).toBe("light");
  await user.click(button("Log out"));
  await waitFor(() => expect(session()).toBeNull());
  expect(window.location.pathname).toBe("/login");
  cleanup();
}, 120000);
