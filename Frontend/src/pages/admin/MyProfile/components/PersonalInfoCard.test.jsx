import { beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import PersonalInfoCard from "./PersonalInfoCard";

describe("PersonalInfoCard", () => {
    beforeEach(() => {
        cleanup();
        localStorage.clear();
    });

    it("shows account details and permissions from the signed-in sub-admin", () => {
        localStorage.setItem(
            "user",
            JSON.stringify({
                fullName: "Asha Rao",
                email: "asha@example.com",
                role: { name: "Operations Admin" },
                expiryDate: "2030-05-20T00:00:00.000Z",
                isActive: true,
                canExportCsv: false,
                permissions: [
                    { module: "dashboard", actions: ["view", "edit"] },
                    { module: "settings", actions: ["view"] },
                ],
            })
        );

        render(<PersonalInfoCard />);

        expect(screen.getByText("Asha Rao")).toBeInTheDocument();
        expect(screen.getByText("asha@example.com")).toBeInTheDocument();
        expect(screen.getByText("Operations Admin")).toBeInTheDocument();
        expect(screen.getByText("20/05/2030")).toBeInTheDocument();
        expect(screen.getByText("Active")).toBeInTheDocument();
        expect(screen.getByText("Restricted")).toBeInTheDocument();
        expect(screen.getByText("Dashboard")).toBeInTheDocument();
        expect(screen.getByText(/View, Edit/)).toBeInTheDocument();
        expect(screen.getByText("Settings")).toBeInTheDocument();
    });

    it.each([
        ["subadmin", "Sub-admin"],
        ["admin", "Admin"],
        ["super-admin", "Super Admin"],
    ])("formats the signed-in %s role", (role, expectedLabel) => {
        localStorage.setItem("user", JSON.stringify({ email: "admin@example.com" }));
        localStorage.setItem("userRole", role);

        render(<PersonalInfoCard />);

        expect(screen.getByText(expectedLabel)).toBeInTheDocument();
    });

    it.each([
        [{ expiryDate: "2030-05-20", status: "Pending" }, "Pending"],
        [{ expiryDate: "2030-05-20", accountStatus: "Suspended" }, "Suspended"],
        [{ expiryDate: "2030-05-20", isActive: false }, "Inactive"],
        [{ expiryDate: "2020-05-20", isActive: true }, "Expired"],
    ])("shows the account status for the signed-in user", (user, expectedStatus) => {
        localStorage.setItem("user", JSON.stringify(user));

        render(<PersonalInfoCard />);

        expect(screen.getByText(expectedStatus)).toBeInTheDocument();
    });

    it("shows page access for object-form permissions without view or edit access", () => {
        localStorage.setItem(
            "user",
            JSON.stringify({
                permissions: {
                    dashboard: { page: true },
                },
            })
        );

        render(<PersonalInfoCard />);

        expect(screen.getByText("Dashboard")).toBeInTheDocument();
        expect(screen.getByText(/Page access/)).toBeInTheDocument();
    });

    it("does not display fabricated details when the signed-in profile omits them", () => {
        localStorage.setItem("user", JSON.stringify({ role: "admin" }));

        render(<PersonalInfoCard />);

        expect(screen.getAllByText("—")).toHaveLength(6);
        expect(screen.queryByText("Abhishek Upadhye")).not.toBeInTheDocument();
    });

    it("renders fallback values when stored profile data is malformed", () => {
        localStorage.setItem("user", "{malformed");

        render(<PersonalInfoCard />);

        expect(screen.getAllByText("—")).toHaveLength(7);
    });
});
