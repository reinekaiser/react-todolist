import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { CheckCircle2, ChevronDown, Trash2, Edit2 } from "lucide-react";

function TodoItem({ todo, onStatusChange, onDelete, onEdit }) {
    const statusColors = {
        "Todo": "bg-slate-100 text-slate-700",
        "In Progress": "bg-blue-100 text-blue-700",
        "Review": "bg-amber-100 text-amber-700",
        "Done": "bg-emerald-100 text-emerald-700",
    };

    const statusOptions = ["Todo", "In Progress", "Review", "Done"];
    const isCompleted = todo.status === "Done" || todo.completed;

    return (
        <Card
            className={`transition-all duration-200 gap-4 ${isCompleted
                ? "border-emerald-200 bg-emerald-50 shadow-sm hover:-translate-y-1"
                : "border-slate-200 bg-white shadow-sm hover:-translate-y-1"
                }`}
        >
            <CardHeader className="flex flex-col gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                    {isCompleted && (
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    <div className="min-w-0 flex-1">
                        <CardTitle
                            className={`text-lg font-semibold ${isCompleted
                                ? "line-through text-slate-500"
                                : "text-slate-900"
                                }`}
                        >
                            {todo.title}
                        </CardTitle>
                    </div>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`cursor-pointer rounded-full px-3 text-xs font-semibold ${statusColors[todo.status]}`}
                        >
                            {todo.status}
                            <ChevronDown className="ml-1 h-3 w-3" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                        {statusOptions.map((status) => (
                            <DropdownMenuItem
                                key={status}
                                onClick={() => onStatusChange?.(todo.id, status)}
                                className={`cursor-pointer ${status === todo.status ? "bg-slate-100" : ""
                                    }`}
                            >
                                <span>{status}</span>
                                {status === todo.status && (
                                    <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-600" />
                                )}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>

            <CardContent
                className={`px-6 pt-0 text-sm ${isCompleted ? "text-slate-400" : "text-slate-600"
                    }`}
            >
                {todo.description}
            </CardContent>

            <CardFooter className="flex items-center justify-between gap-4 px-6 pt-0">
                {isCompleted && (
                    <span className="text-xs font-semibold text-emerald-600">✓ Đã hoàn thành</span>
                )}
                {!isCompleted && (
                    <span className="text-xs text-slate-500">ID #{todo.id}</span>
                )}
                <div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit?.(todo)}
                        className=""
                    >
                        <Edit2 className="" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete?.(todo.id)}
                        className="text-destructive hover:text-destructive/80"
                    >
                        <Trash2 className="" />
                    </Button>
                </div>

            </CardFooter>
        </Card>
    );
}

export default TodoItem;
