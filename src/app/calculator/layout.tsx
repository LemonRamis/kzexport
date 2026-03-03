import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Калькулятор растаможки",
    description:
        "Рассчитайте стоимость импорта авто из США «под ключ»: пошлина, НДС, фрахт, утильсбор, регистрация. Бесплатный расчёт для Казахстана.",
    openGraph: {
        title: "Калькулятор растаможки авто из США — KZExport",
        description:
            "Онлайн-калькулятор стоимости импорта автомобилей из США в Казахстан с учётом всех пошлин и сборов.",
    },
};

export default function CalculatorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
