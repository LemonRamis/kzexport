import { getUser } from "@/actions/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const userData = await getUser();

    if (!userData) {
        redirect("/login");
    }

    return <>{children}</>;
}
