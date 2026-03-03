import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export default function TelegramSection() {
    return (
        <section className="py-20 relative overflow-hidden bg-gradient-to-br from-blue-900 to-indigo-950 border-y border-blue-800/50">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: "40px 40px"
            }} />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <div className="max-w-3xl mx-auto space-y-6">
                    <div className="mx-auto w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.5)] mb-8">
                        <Send className="w-8 h-8 text-white ml-[-2px] mt-[2px]" />
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                        Горячие лоты и ежедневные предложения
                    </h2>

                    <p className="text-lg text-blue-200">
                        Подпишитесь на наш закрытый Telegram-канал. Каждый день мы публикуем самые выгодные автомобили с аукционов США с полным расчетом стоимости "под ключ" до Алматы.
                    </p>

                    <div className="pt-6">
                        <a
                            href="https://t.me/kzexport_official"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button size="lg" className="bg-[#2AABEE] hover:bg-[#229ED9] text-white shadow-xl shadow-[#2AABEE]/20 rounded-full h-14 px-8 text-base font-semibold group">
                                <Send className="w-5 h-5 mr-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                                Подписаться на канал
                            </Button>
                        </a>
                    </div>

                    <div className="flex items-center justify-center gap-6 text-sm text-blue-300 pt-8 font-medium">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            Обновление каждый день
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-400" />
                            Прямые цены без наценок
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
