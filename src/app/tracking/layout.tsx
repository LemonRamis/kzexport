import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Отслеживание доставки",
    description:
        "Отследите доставку вашего авто из США в Казахстан по VIN-коду. Отображение текущего этапа: аукцион → доставка → таможня → выдача.",
    openGraph: {
        title: "Трекинг доставки авто — KZExport",
        description:
            "Отслеживайте статус доставки авто из США в реальном времени.",
    },
};

export default function TrackingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
