"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
    currentPage: number;
    totalPages: number;
};

export default function Pagination({ currentPage, totalPages }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();

    if (totalPages <= 1) return null;

    function goToPage(page: number) {
        const params = new URLSearchParams(searchParams.toString());
        if (page <= 1) {
            params.delete("page");
        } else {
            params.set("page", page.toString());
        }
        router.push(`/cars?${params.toString()}`);
    }

    // Generate page numbers to show
    const pages: (number | "...")[] = [];
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            pages.push(i);
        } else if (pages[pages.length - 1] !== "...") {
            pages.push("...");
        }
    }

    return (
        <div className="flex items-center justify-center gap-1.5 mt-8">
            <Button
                variant="ghost"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => goToPage(currentPage - 1)}
                className="text-slate-400 hover:text-white disabled:opacity-30"
            >
                <ChevronLeft className="h-4 w-4" />
            </Button>

            {pages.map((p, idx) =>
                p === "..." ? (
                    <span key={`dots-${idx}`} className="px-2 text-xs text-slate-600">
                        ...
                    </span>
                ) : (
                    <Button
                        key={p}
                        variant="ghost"
                        size="sm"
                        onClick={() => goToPage(p)}
                        className={`h-8 w-8 p-0 text-sm ${p === currentPage
                                ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                            }`}
                    >
                        {p}
                    </Button>
                )
            )}

            <Button
                variant="ghost"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => goToPage(currentPage + 1)}
                className="text-slate-400 hover:text-white disabled:opacity-30"
            >
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
}
