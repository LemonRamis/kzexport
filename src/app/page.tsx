import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Car, Calculator, Shield, Globe, ArrowRight, Clock, CheckCircle2, MapPin, Star } from "lucide-react";
import AboutSection from "@/components/home/about-section";
import LeadFormSection from "@/components/home/lead-form-section";
import TelegramSection from "@/components/home/telegram-section";
import FaqSection from "@/components/home/faq-section";

const DELIVERIES = [
  {
    make: "Toyota Camry 2022",
    route: "Хьюстон → Алматы",
    days: 47,
    price: "₸8 900 000",
    rating: 5,
    client: "Ержан К.",
    review: "Всё чётко, авто пришло в идеальном состоянии. Рекомендую!",
  },
  {
    make: "BMW X5 2021",
    route: "Лос-Анджелес → Астана",
    days: 52,
    price: "₸15 200 000",
    rating: 5,
    client: "Алия М.",
    review: "Второй авто заказываю — сервис на высоте, доставка точно в срок.",
  },
  {
    make: "Tesla Model Y 2023",
    route: "Нью-Джерси → Алматы",
    days: 45,
    price: "₸18 500 000",
    rating: 5,
    client: "Дамир Т.",
    review: "Электромобиль без пошлин — огромная экономия. Спасибо команде!",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-indigo-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />

        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-400">
              <Globe className="h-3.5 w-3.5" />
              Copart & IAAI → Казахстан
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl">
              Импорт авто
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                из США
              </span>
            </h1>

            <p className="text-lg text-slate-400 max-w-xl md:text-xl">
              Покупайте автомобили с аукционов Copart и IAAI до{" "}
              <span className="text-white font-semibold">40% дешевле</span>{" "}
              рынка. Полное сопровождение, прозрачная история, доставка до Алматы.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/cars">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25 transition-all hover:shadow-blue-600/40 w-full sm:w-auto"
                >
                  Смотреть каталог
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/calculator">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white w-full sm:w-auto"
                >
                  <Calculator className="mr-2 h-4 w-4" />
                  Рассчитать стоимость
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Social Proof — Кейсы доставки */}
      <section className="border-t border-slate-800/50 bg-slate-950">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1.5 text-sm text-green-400 mb-4">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Реальные доставки
            </div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Нам доверяют
            </h2>
            <p className="text-slate-500 mt-2 max-w-md mx-auto">
              Каждый автомобиль — это реальная история успешной доставки из США в Казахстан.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {DELIVERIES.map((d) => (
              <div
                key={d.make}
                className="group rounded-xl border border-slate-800/50 bg-slate-900/30 backdrop-blur-sm p-6 transition-all hover:border-blue-500/20 hover:shadow-lg hover:shadow-blue-500/5"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-400">
                    <Car className="h-5 w-5" />
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: d.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                </div>

                {/* Car info */}
                <h3 className="font-semibold text-white mb-1">{d.make}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {d.route}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {d.days} дней
                  </span>
                </div>

                {/* Review */}
                <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                  «{d.review}»
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-800/50">
                  <span className="text-xs text-slate-600">{d.client}</span>
                  <span className="text-sm font-semibold text-green-400">{d.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800/50 bg-slate-900/30">
        <div className="container mx-auto px-4 py-20">
          <h2 className="text-center text-2xl font-bold text-white mb-12 md:text-3xl">
            Почему выбирают нас
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Car,
                title: "Широкий выбор",
                desc: "Доступ к тысячам авто с аукционов Copart и IAAI. Все марки и модели.",
              },
              {
                icon: Calculator,
                title: "Прозрачные цены",
                desc: "Онлайн-калькулятор стоимости «под ключ» с учётом всех пошлин и сборов.",
              },
              {
                icon: Shield,
                title: "Проверенная история",
                desc: "Полный отчёт по VIN: пробег, ДТП, сервисная история, статус запчастей.",
              },
              {
                icon: Globe,
                title: "Доставка до двери",
                desc: "Логистика по США → морской фрахт → растаможка → доставка до Алматы.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-xl border border-slate-800/50 bg-slate-900/50 p-6 transition-all hover:border-blue-500/30 hover:bg-slate-800/30"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-semibold text-white">{title}</h3>
                <p className="text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing & Capture */}
      <LeadFormSection />
      <TelegramSection />
      <FaqSection />

      {/* CTA */}
      <section className="border-t border-slate-800/50">
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-white mb-4 md:text-3xl">
            Готовы найти своё авто?
          </h2>
          <p className="text-slate-500 mb-8 max-w-lg mx-auto">
            Зарегистрируйтесь, выберите автомобиль из каталога и оформите заказ.
            Мы позаботимся о доставке.
          </p>
          <Link href="/cars">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25"
            >
              Перейти в каталог
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
