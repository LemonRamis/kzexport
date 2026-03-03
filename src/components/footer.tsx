import Link from "next/link";
import { Car, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-slate-800/50 bg-slate-950">
            <div className="container mx-auto px-4 py-12">
                <div className="grid gap-8 md:grid-cols-3">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                                <Car className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-lg font-bold text-white">
                                KZ<span className="text-blue-400">Export</span>
                            </span>
                        </Link>
                        <p className="text-sm text-slate-500 max-w-xs">
                            Импорт автомобилей из США в Казахстан. Надёжно, прозрачно, выгодно.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            Навигация
                        </h3>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li>
                                <Link href="/cars" className="hover:text-blue-400 transition-colors">
                                    Каталог авто
                                </Link>
                            </li>
                            <li>
                                <Link href="/calculator" className="hover:text-blue-400 transition-colors">
                                    Калькулятор растаможки
                                </Link>
                            </li>
                            <li>
                                <Link href="/tracking" className="hover:text-blue-400 transition-colors">
                                    Отслеживание доставки
                                </Link>
                            </li>
                            <li>
                                <Link href="/login" className="hover:text-blue-400 transition-colors">
                                    Личный кабинет
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contacts */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            Контакты
                        </h3>
                        <ul className="space-y-3 text-sm text-slate-500">
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-blue-400" />
                                +7 (777) 000-00-00
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-blue-400" />
                                info@kzexport.kz
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-blue-400" />
                                г. Алматы, Казахстан
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-slate-800/50 text-center text-xs text-slate-600">
                    © {new Date().getFullYear()} KZExport. Все права защищены.
                </div>
            </div>
        </footer>
    );
}
