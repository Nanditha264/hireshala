import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PrivateApi from "../../../utils/privateApi";
import AdminHeader from "./AdminHeader";

vi.mock("../../../utils/privateApi", () => ({
    default: { get: vi.fn() },
}));

describe("AdminHeader role label", () => {
    beforeEach(() => {
        cleanup();
        localStorage.clear();
        vi.clearAllMocks();
    });

    it.each([
        ["subadmin", "Sub Admin"],
        ["sub_admin", "Sub Admin"],
        ["admin", "Admin"],
        ["super-admin", "Super Admin"],
    ])("shows %s as %s", (role, expectedLabel) => {
        localStorage.setItem("userRole", role);

        render(
            <MemoryRouter>
                <AdminHeader />
            </MemoryRouter>
        );

        expect(screen.getByText(expectedLabel)).toBeInTheDocument();
    });

    it("loads and stores the full name when the login response omitted it", async () => {
        localStorage.setItem("userRole", "subadmin");
        localStorage.setItem(
            "user",
            JSON.stringify({ email: "onkar@example.com", role: "subadmin" })
        );
        PrivateApi.get.mockResolvedValue({
            data: { data: { fullName: "Onkar Pawar" } },
        });

        render(
            <MemoryRouter>
                <AdminHeader />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText("Sub Admin"));
        await waitFor(() => {
            expect(screen.getByText("Onkar Pawar")).toBeInTheDocument();
        });
        expect(JSON.parse(localStorage.getItem("user")).fullName).toBe(
            "Onkar Pawar"
        );
    });

    it("does not render the notification button while keeping the profile trigger intact", () => {
        localStorage.setItem("userRole", "admin");

        render(
            <MemoryRouter>
                <AdminHeader />
            </MemoryRouter>
        );

        expect(
            screen.queryByRole("button", { name: /notifications/i })
        ).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: /admin/i })).toBeInTheDocument();
    });
});
