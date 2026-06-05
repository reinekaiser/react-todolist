import { Button } from '@/components/ui/button'
import { LIMIT } from '@/mockData';
import React from 'react'

export default function Page({ page, setPage, totalPages, offset,  length}) {
    const handlePrevPage = () => {
        setPage((currentPage) => Math.max(1, currentPage - 1));
    };

    const handleNextPage = () => {
        setPage((currentPage) => (currentPage < totalPages ? currentPage + 1 : currentPage));
    };

    return (

        <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row">
            <div className="text-sm text-slate-600">
                <span className="font-semibold">{offset + 1}</span> -{" "}
                <span className="font-semibold">{Math.min(offset + LIMIT, length)}</span> trên{" "}
                <span className="font-semibold">{length}</span> mục
            </div>

            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrevPage}
                    disabled={page === 1}
                >
                    Trang trước
                </Button>

                <span className="min-w-12 text-center text-sm font-medium text-slate-700">
                    {page} / {totalPages}
                </span>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextPage}
                    disabled={page === totalPages}
                >
                    Trang sau
                </Button>
            </div>
        </div>
    )
}
