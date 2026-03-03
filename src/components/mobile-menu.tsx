"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Car, Calculator, Package, LogIn, LayoutDashboard, X } from "lucide-react";

const NAV_LINKS = [
    { href: "/cars", label: "Каталог", icon: Car },
    { href: "/calculator", label: "Калькулятор", icon: Calculator },
    { href: "/tracking", label: "Трекинг", icon: Package },
];

export default function MobileMenu({ isLoggedIn, userName }: { isLoggedIn: boolean; userName?: string | null }) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className="md:hidden text-slate-400 hover:text-white hover:bg-slate-800/50 -ml-2"
                >
                    <Menu className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-slate-950 border-slate-800/50 p-0">
                <SheetHeader className="p-5 border-b border-slate-800/50">
                    <SheetTitle className="flex items-center gap-2 text-white">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                            <Car className="h-4 w-4 text-white" />
                        </div>
                        KZ<span className="text-blue-400">Export</span>
                    </SheetTitle>
                </SheetHeader>

                <nav className="flex flex-col p-3 gap-1">
                    {NAV_LINKS.map(({ href, label, icon: Icon }) => {
                        const isActive = pathname === href;
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${isActive
                                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                        : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                                    }`}
                            >
                                <Icon className="h-4 w-4" />
                                {label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto p-3 border-t border-slate-800/50 absolute bottom-0 left-0 right-0">
                    {isLoggedIn ? (
                        <Link
                            href="/dashboard"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800/50 hover:text-white transition-colors"
                        >
                            <LayoutDashboard className="h-4 w-4" />
                            {userName || "Кабинет"}
                        </Link>
                    ) : (
                        <Link href="/login" onClick={() => setOpen(false)}>
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                                <LogIn className="h-4 w-4 mr-2" />
                                Войти
                            </Button>
                        </Link>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}
