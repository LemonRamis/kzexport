import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const FAQ_ITEMS = [
    {
        question: "Сколько времени занимает доставка авто из США в Казахстан?",
        answer: "В среднем доставка занимает от 45 до 60 дней. Срок зависит от местоположения аукциона в США, загруженности портов и погодных условий. Вы сможете отслеживать каждый этап перемещения вашего авто в личном кабинете."
    },
    {
        question: "Какие гарантии вы предоставляете?",
        answer: "Мы гарантируем полную прозрачность сделки. Перед покупкой мы детально проверяем историю автомобиля по базам CARFAX и AutoCheck, оцениваем реальный ущерб по фотографиям с аукциона. Все платежи проходят официально по договору."
    },
    {
        question: "Можно ли купить авто без повреждений?",
        answer: "Да, на аукционах США продаются не только битые авто. Часто встречаются варианты с минимальными повреждениями (царапины, вмятины), после града, угона или вообще целые автомобили от лизинговых компаний. Мы подберем вариант под ваши критерии."
    },
    {
        question: "Что входит в услугу «Авто под ключ»?",
        answer: "В услугу входит: подбор авто, проверка истории, участие в торгах, оплата инвойса, доставка по США до порта, фрахт через океан, доставка до Алматы, таможенная очистка, оплата утильсбора и помощь в постановке на учет. Вы получаете готовый автомобиль с номерами РК."
    },
    {
        question: "Как происходит оплата?",
        answer: "Оплата происходит в несколько этапов для вашей безопасности: 1) Депозит перед началом торгов. 2) Оплата стоимости авто и сбора аукциона после выигрыша (напрямую в США). 3) Оплата за логистику. 4) Таможенные сборы и сертификация по прибытию авто в РК."
    }
];

export default function FaqSection() {
    return (
        <section className="py-24 bg-slate-950">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-900 border border-slate-800 mb-6">
                            <HelpCircle className="w-6 h-6 text-blue-400" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">Часто задаваемые вопросы</h2>
                        <p className="text-slate-400 text-lg">
                            Ответы на самые популярные вопросы о покупке и доставке авто из США
                        </p>
                    </div>

                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {FAQ_ITEMS.map((item, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border border-slate-800 bg-slate-900/50 rounded-lg px-6 data-[state=open]:bg-slate-900 data-[state=open]:border-blue-500/30 transition-colors"
                            >
                                <AccordionTrigger className="text-left text-white hover:text-blue-400 hover:no-underline py-6">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-slate-400 leading-relaxed pb-6 pt-2">
                                    {item.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
