import Image from "next/image"

import { BUS_CLASSES } from "@/features/search/data/busClasses"

export default function BusClass() {
    return (
        <div className="mt-4">
            <h3 className="font-bold text-gray-[900] text-[17px] mb-4 px-1">Kelas Bus</h3>

            <div className="flex gap-4 overflow-x-auto pb-4 snap-x px-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {BUS_CLASSES.map((item) => (
                    <div
                        key={item.id}
                        className="min-w-35 bg-white rounded-[20px] p-1 shadow-sm snap-start cursor-pointer hover:shadow-md transition-shadow"
                    >
                        <div className="h-23.75 w-full bg-gray-200 rounded-[14px] mb-3 overflow-hidden relative">
                            <Image
                                src={item.imageUrl}
                                alt={item.name}
                                fill
                                sizes="140px"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent" />
                        </div>
                        <div className="px-1.5 pb-2">
                            <p className="text-[14px] font-bold text-gray-[900]">{item.name}</p>
                            <p className="text-[12px] text-gray-400 font-medium mt-0.5">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

