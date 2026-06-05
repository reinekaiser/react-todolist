import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { CheckCircle2, ChevronDown, Search } from "lucide-react";

const STATUS_OPTIONS = ["All", "Todo", "In Progress", "Review", "Done"];

export default function Filter({ status, search, onStatusChange, onSearchChange }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="lg"
                            className="border border-gray-300"
                        >
                            {status}
                            <ChevronDown className="ml-1 h-3 w-3" />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent>
                        {STATUS_OPTIONS.map((option) => (
                            <DropdownMenuItem
                                key={option}
                                size="sm"
                                onClick={() => onStatusChange(option)}
                            >
                                <span>{option}</span>
                                {status === option && (
                                    <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-600" />
                                )}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
                
                <div className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3">
                    <Search className="h-4 w-4 text-slate-500" />
                    <Input
                        value={search}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Search title..."
                        className="border-0 bg-transparent px-0 py-0 text-sm focus-visible:ring-0"
                    />
                </div>
            </div>
        </div>
    );
}
