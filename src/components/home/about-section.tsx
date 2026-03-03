import { ShieldCheck, MapPin, BadgeDollarSign, HeartHandshake } from "lucide-react";

export default function AboutSection() {
    return (
        <section className="py-24 bg-slate-900 overflow-hidden relative border-t border-slate-800">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Text Block */}
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                            Новый уровень доставки авто из США в <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Казахстан</span>
                        </h2>

                        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                            Мы берем на себя все этапы: от подбора машины на аукционах <strong>Copart и IAAI</strong> до доставки под ключ в Алматы. Никаких скрытых платежей, полная прозрачность и защита ваших интересов на каждом этапе сделки.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                                        <BadgeDollarSign className="w-5 h-5 text-blue-400" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white mb-1">Выгода до 40%</h3>
                                    <p className="text-sm text-slate-500">Экономьте миллионы тенге по сравнению с ценами на локальном рынке.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white mb-1">Чистая история</h3>
                                    <p className="text-sm text-slate-500">Полная проверка VIN и CARFAX перед покупкой. Вы знаете всё о машине.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                                        <MapPin className="w-5 h-5 text-orange-400" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white mb-1">Трекинг 24/7</h3>
                                    <p className="text-sm text-slate-500">Отслеживайте каждый этап передвижения авто в удобном личном кабинете.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                                        <HeartHandshake className="w-5 h-5 text-purple-400" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white mb-1">Сервис "Под ключ"</h3>
                                    <p className="text-sm text-slate-500">От торгов до растаможки — мы берем всю бюрократию на себя.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image/Visual Block */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 shadow-2xl p-2 pb-0">
                            <img
                                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200"
                                alt="Dodge Challenger"
                                className="rounded-xl w-full h-[360px] object-cover"
                            />

                            {/* Floating overlay card */}
                            <div className="absolute bottom-6 -left-6 bg-slate-900/90 backdrop-blur-md border border-slate-700 p-4 rounded-xl shadow-xl flex items-center gap-4 hidden sm:flex">
                                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                                    <ShieldCheck className="w-6 h-6 text-emerald-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">Доверие клиентов</p>
                                    <p className="text-xs text-slate-400">Гарантия результата</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
