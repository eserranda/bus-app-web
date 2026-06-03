import { ArrowRight, Bus, ChevronRight } from "lucide-react"
import { MOCK_RECENT_SEARCHES } from "@/features/home/data/mockRecentSearches"

export default function RecentSearch() {
    return (
        <div className="mt-2 pb-6">
            <div className="flex justify-between items-center mb-4 px-1">
                <h3 className="font-bold text-gray-[900] text-[17px]">Pencarian Terakhir</h3>
                <span className="text-[#3a75c4] font-bold text-[14px] cursor-pointer hover:text-blue-700">Hapus</span>
            </div>

            <div className="bg-white rounded-[20px] shadow-sm px-5 py-2">
                {MOCK_RECENT_SEARCHES.map((item, idx) => (
                    <div
                        key={item.id}
                        className={`flex items-center justify-between py-4 cursor-pointer hover:opacity-80 ${idx < MOCK_RECENT_SEARCHES.length - 1 ? "border-b border-gray-100" : ""}`}
                    >
                        <div className="flex items-center gap-4">
                            <Bus className="w-5.5 h-5.5 text-gray-400" />
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-gray-800 text-[15px]">{item.origin}</span>
                                    <ArrowRight className="w-4 h-4 text-gray-400" />
                                    <span className="font-bold text-gray-800 text-[15px]">{item.destination}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-[13px] text-gray-500 font-medium">{item.date}</span>
                            <div className="bg-gray-50 p-1.5 rounded-full">
                                <ChevronRight className="w-4 h-4 text-gray-400" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

