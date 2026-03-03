"use client";

import { useState } from "react";
import { createLead } from "@/actions/leads";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Car, CheckCircle2, Loader2, Sparkles } from "lucide-react";

export default function LeadFormSection() {
    const [pending, setPending] = useState(false);
    const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setPending(true);
        setStatus(null);

        const formData = new FormData(e.currentTarget);
        const res = await createLead(formData);

        if (res?.error) {
            setStatus({ type: "error", text: res.error });
        } else if (res?.success) {
            setStatus({ type: "success", text: "Спасибо! Заявка успешно отправлена. Эксперт скоро свяжется с вами." });
            (e.target as HTMLFormElement).reset();
        }

        setPending(false);
    }

    return (
        <section className="py-24 relative overflow-hidden bg-slate-950">
            {/* Ambient gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-gradient-to-r from-blue-600/20 to-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 lg:p-12 shadow-2xl overflow-hidden relative">
                        {/* Decorative background overlay */}
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000')] opacity-5 bg-cover bg-center mix-blend-overlay" />

                        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">

                            {/* Text part */}
                            <div className="md:w-1/2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                                    <Sparkles className="w-4 h-4" />
                                    Готовы к новому авто?
                                </div>
                                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                                    Подберем идеальное авто под ваш бюджет
                                </h2>
                                <p className="text-slate-400 text-lg mb-6">
                                    Оставьте заявку на бесплатную консультацию. Наш эксперт свяжется с вами, задаст несколько вопросов и предложит варианты с аукционов, от которых будет сложно отказаться.
                                </p>

                                <ul className="space-y-3 text-sm text-slate-300">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                        <span>Доступ к закрытым торгам Copart и IAAI</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                        <span>Детальный расчет стоимости до Алматы</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                        <span>Проверка истории по CARFAX</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Form part */}
                            <div className="md:w-1/2 w-full">
                                <div className="bg-slate-950/80 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl">
                                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                                        <Car className="w-5 h-5 text-blue-400" />
                                        Заявка на подбор
                                    </h3>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="space-y-2">
                                            <Input
                                                name="name"
                                                placeholder="Ваше имя"
                                                required
                                                className="bg-slate-900 border-slate-700/50 text-white h-12"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Input
                                                name="phone"
                                                placeholder="Номер телефона (+7...)"
                                                type="tel"
                                                required
                                                className="bg-slate-900 border-slate-700/50 text-white h-12"
                                            />
                                        </div>

                                        {status && (
                                            <div className={`text-sm p-4 rounded-xl flex items-start gap-3 ${status.type === "error" ? "bg-red-500/10 border border-red-500/20 text-red-500" : "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"}`}>
                                                {status.type === "success" && <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />}
                                                <div>{status.text}</div>
                                            </div>
                                        )}

                                        <Button
                                            type="submit"
                                            disabled={pending || status?.type === "success"}
                                            className="w-full h-12 text-base font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
                                        >
                                            {pending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Отправить запрос"}
                                        </Button>

                                        <p className="text-xs text-center text-slate-500 pt-2">
                                            Нажимая кнопку, вы даете согласие на обработку данных
                                        </p>
                                    </form>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
