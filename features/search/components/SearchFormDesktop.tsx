import { SearchFormState } from "@/features/search/hooks/useSearchForm"

// TODO: Implementasi form pencarian versi desktop menggunakan SearchFormState
// yang sudah tersedia (origin, destination, date, passengers, dll.)
export default function SearchFormDesktop(_props: SearchFormState) {
    return (
        <div className="bg-white rounded-[20px] shadow-md p-6 border border-gray-100 flex items-center justify-center h-48 mt-5">
            <p className="text-gray-500 font-medium text-lg">Tampilan Form Pencarian Desktop (Akan Datang)</p>
        </div>
    )
}

