import { getUser } from "@/actions/auth";
import { redirect } from "next/navigation";
import SettingsClient from "./settings-client";

export const metadata = {
    title: "Настройки профиля",
};

export default async function SettingsPage() {
    const userData = await getUser();

    if (!userData || !userData.profile) {
        redirect("/login");
    }

    return (
        <SettingsClient
            profile={userData.profile}
            email={userData.user.email || ""}
        />
    );
}
