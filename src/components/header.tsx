import Link from "next/link";
import { Car, LogIn, LayoutDashboard, Calculator, Package } from "lucide-react";
import { getUser } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { signout } from "@/actions/auth";
import MobileMenu from "@/components/mobile-menu";

export default async function Header() {
    const userData = await getUser();

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Mobile Menu + Logo */}
                <div className="flex items-center gap-2">
                    <MobileMenu
                        isLoggedIn={!!userData}
                        userName={userData?.profile?.full_name}
                    />
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20 transition-shadow group-hover:shadow-blue-500/40">
                            <Car className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-lg font-bold text-white tracking-tight">
                            KZ<span className="text-blue-400">Export</span>
                        </span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-1">
                    <Link
                        href="/cars"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-800/50 hover:text-white"
                    >
                        <Car className="h-4 w-4" />
                        Каталог
                    </Link>
                    <Link
                        href="/calculator"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-800/50 hover:text-white"
                    >
                        <Calculator className="h-4 w-4" />
                        Калькулятор
                    </Link>
                    <Link
                        href="/tracking"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-800/50 hover:text-white"
                    >
                        <Package className="h-4 w-4" />
                        Трекинг
                    </Link>
                </nav>

                {/* Auth */}
                <div className="flex items-center gap-3">
                    {userData ? (
                        <>
                            <Link href="/dashboard">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-slate-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    <LayoutDashboard className="h-4 w-4 mr-2" />
                                    <span className="hidden sm:inline">{userData.profile?.full_name || "Кабинет"}</span>
                                </Button>
                            </Link>
                            <form action={signout}>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 hidden sm:flex"
                                >
                                    Выйти
                                </Button>
                            </form>
                        </>
                    ) : (
                        <Link href="/login">
                            <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
                            >
                                <LogIn className="h-4 w-4 mr-2" />
                                <span className="hidden sm:inline">Войти</span>
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
