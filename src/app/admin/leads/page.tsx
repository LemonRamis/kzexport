import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Clock, Phone, User, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { updateLeadStatus } from "@/actions/admin-leads";

const STATUS_COLORS: Record<string, string> = {
    new: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    in_progress: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    rejected: "bg-red-500/10 text-red-500 border-red-500/20",
};

const STATUS_LABELS: Record<string, string> = {
    new: "Новая",
    in_progress: "В работе",
    completed: "Завершена",
    rejected: "Отменена",
};

export default async function AdminLeadsPage() {
    const supabase = await createClient();

    // Fetch all leads descending by created_at
    const { data: leads } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-white mb-8">Управление заявками (Лиды)</h1>

            <div className="flex gap-4 mb-8 flex-wrap">
                <Badge variant="outline" className="border-blue-500/30 text-blue-400 bg-blue-500/10 px-3 py-1 text-sm">Новая</Badge>
                <Badge variant="outline" className="border-yellow-500/30 text-yellow-500 bg-yellow-500/10 px-3 py-1 text-sm">В работе</Badge>
                <Badge variant="outline" className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 px-3 py-1 text-sm">Успешно</Badge>
                <Badge variant="outline" className="border-red-500/30 text-red-500 bg-red-500/10 px-3 py-1 text-sm">Отказ</Badge>
            </div>

            <div className="grid gap-4">
                {leads?.map((lead) => (
                    <Card key={lead.id} className="bg-slate-900 border-slate-800">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">

                                <div className="space-y-3 flex-1">
                                    <div className="flex items-center gap-3">
                                        <Badge variant="outline" className={`${STATUS_COLORS[lead.status]} px-2.5 py-0.5 font-medium`}>
                                            {STATUS_LABELS[lead.status] || lead.status}
                                        </Badge>
                                        <span className="text-sm text-slate-500 flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            {format(new Date(lead.created_at), "dd MMM yyyy, HH:mm", { locale: ru })}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2 text-white font-medium text-lg">
                                            <User className="w-4 h-4 text-slate-400" />
                                            {lead.name}
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-300">
                                            <Phone className="w-4 h-4 text-blue-400" />
                                            <a href={`tel:${lead.phone}`} className="hover:text-blue-400 hover:underline transition-colors">
                                                {lead.phone}
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 shrink-0">
                                    {lead.status !== "new" && (
                                        <form action={async () => {
                                            "use server";
                                            await updateLeadStatus(lead.id, "new");
                                        }}>
                                            <Button size="sm" variant="outline" className="border-blue-500/50 text-blue-500 hover:bg-blue-500/10">
                                                <AlertCircle className="w-4 h-4 mr-1" /> В Новые
                                            </Button>
                                        </form>
                                    )}
                                    {lead.status !== "in_progress" && (
                                        <form action={async () => {
                                            "use server";
                                            await updateLeadStatus(lead.id, "in_progress");
                                        }}>
                                            <Button size="sm" variant="outline" className="border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10">
                                                <Clock className="w-4 h-4 mr-1" /> В работу
                                            </Button>
                                        </form>
                                    )}
                                    {lead.status !== "completed" && (
                                        <form action={async () => {
                                            "use server";
                                            await updateLeadStatus(lead.id, "completed");
                                        }}>
                                            <Button size="sm" variant="outline" className="border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10">
                                                <CheckCircle2 className="w-4 h-4 mr-1" /> Успех
                                            </Button>
                                        </form>
                                    )}
                                    {lead.status !== "rejected" && (
                                        <form action={async () => {
                                            "use server";
                                            await updateLeadStatus(lead.id, "rejected");
                                        }}>
                                            <Button size="sm" variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10">
                                                <XCircle className="w-4 h-4 mr-1" /> Отказ
                                            </Button>
                                        </form>
                                    )}
                                </div>

                            </div>
                        </CardContent>
                    </Card>
                ))}

                {(!leads || leads.length === 0) && (
                    <div className="text-center py-20 text-slate-500">
                        Пока нет ни одной заявки. Скоро они здесь появятся!
                    </div>
                )}
            </div>
        </div>
    );
}
