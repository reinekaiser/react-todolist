import { useEffect, useState } from "react";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Form({ open, setOpen, mode, onSubmit, editingTodo }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Todo");
    const [errors, setErrors] = useState({ title: "", description: "", due: "" });

    const isEditing = mode === "edit";

    useEffect(() => {
        if (editingTodo) {
            setTitle(editingTodo.title || "");
            setDescription(editingTodo.description || "");
            setStatus(editingTodo.status || "Todo");
        }
    }, [editingTodo]);

    const validateFields = () => {
        const nextErrors = { title: "", description: "", due: "" };

        if (!title.trim()) {
            nextErrors.title = "Tiêu đề là bắt buộc.";
        } else if (title.trim().length < 3) {
            nextErrors.title = "Tiêu đề phải có ít nhất 3 ký tự.";
        }

        if (description.trim().length > 200) {
            nextErrors.description = "Mô tả không được vượt quá 200 ký tự.";
        }

        setErrors(nextErrors);
        return nextErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const nextErrors = validateFields();
        if (nextErrors.title || nextErrors.description) {
            return;
        }

        const payload = {
            title: title.trim(),
            description: description.trim() || "Todo mới chưa có mô tả.",
            status,
            completed: status === "Done",
        };

        onSubmit(payload);
        resetForm();
        setOpen(false);
    };

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setStatus("Todo");
        setErrors({ title: "", description: "", due: "" });
    };


    return (
        <Dialog
            open={open}
            onOpenChange={setOpen}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className={`text-xl`}>Thêm Todo mới</DialogTitle>
                    <DialogDescription className="text-sm text-slate-500">
                        Nhập thông tin todo và lưu ngay mà không cần database.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="todo-title">Tiêu đề</Label>
                        <Input
                            id="todo-title"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="Nhập tiêu đề"
                            className={errors.title ? "border-destructive text-destructive" : ""}
                        />
                        {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="todo-description">Mô tả</Label>
                        <textarea
                            id="todo-description"
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            className={`min-h-28 w-full rounded-md border px-3 py-2 text-base shadow-xs outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 ${errors.description ? "border-destructive text-destructive" : "border-input bg-transparent"}`}
                            placeholder="Nhập mô tả"
                        />
                        {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="todo-status">Trạng thái</Label>
                        <select
                            id="todo-status"
                            value={status}
                            onChange={(event) => setStatus(event.target.value)}
                            className="h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 text-base shadow-xs outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                            <option>Todo</option>
                            <option>In Progress</option>
                            <option>Review</option>
                            <option>Done</option>
                        </select>
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={!title.trim() || errors.title || errors.description}>
                            {isEditing ? "Cập nhật" : "Lưu Todo"}
                        </Button>
                        <Button
                            variant="outline" type="button"
                            onClick={() => {
                                setOpen(false);
                            }}
                        >
                            Huỷ
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
