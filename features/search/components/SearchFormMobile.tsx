"use client"

import { MapPin, Bus, ArrowUpDown, Calendar as CalendarIcon, User, Search, ChevronRight, X, Minus, Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { id } from "date-fns/locale"

import { Calendar } from "@/components/ui/calendar"
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger
} from "@/components/ui/drawer"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList
} from "@/components/ui/command"

import { SearchFormState } from "@/features/search/hooks/useSearchForm"
import { CITIES } from "@/features/search/data/cities"

const MaleIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="10" cy="14" r="5" />
        <path d="M19 5l-5.5 5.5M19 5h-5M19 5v5" />
    </svg>
)


const FemaleIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14v6M9 17h6" />
    </svg>
)

export default function SearchFormMobile(props: SearchFormState) {
    const router = useRouter()

    const {
        origin, setOrigin,
        destination, setDestination,
        date, setDate,
        originOpen, setOriginOpen,
        destOpen, setDestOpen,
        dateOpen, setDateOpen,
        passengerOpen, setPassengerOpen,
        passengers,
        handleSwap,
        setToday,
        setTomorrow,
        isToday,
        isTomorrow,
        addPassenger,
        removePassenger,
        updateGender
    } = props;

    // Class drawer kota dibuat statis dengan tinggi eksplisit.
    // Tailwind tidak bisa membaca class dinamis seperti top-[${value}], jadi pakai class literal agar CSS pasti dibuat.
    // Input tetap diam; yang berubah hanya area list kota yang scroll.
    const cityDrawerClassName = "top-[calc(env(safe-area-inset-top)+72px)] h-[calc(100dvh-72px-env(safe-area-inset-top))] max-h-[calc(100dvh-72px-env(safe-area-inset-top))] overflow-hidden transition-transform duration-300 ease-out data-[vaul-drawer-direction=bottom]:mt-0 data-[vaul-drawer-direction=bottom]:rounded-t-[28px]"

    // Navigasi ke halaman hasil pencarian menggunakan query params dari form.
    const handleSearch = () => {
        const safeDate = date ?? new Date()
        const query = new URLSearchParams({
            origin: origin.code,
            destination: destination.code,
            date: format(safeDate, "yyyy-MM-dd"),
            passengers: String(passengers.length || 1),
        })

        router.push(`/search?${query.toString()}`)
    }

    return (
        <div className="space-y-2">
            {/* Title center */}
            {/* <div className="-mt-13.75 pb-3 flex justify-center">
                <h1 className="text-white text-[24px] font-bold tracking-wide drop-shadow-sm">Cari Tiket Bus</h1>
            </div> */}

            {/* From - To Location */}
            <div className="bg-white rounded-[20px] p-4 flex items-center relative shadow-sm">
                <div className="flex flex-col w-full pr-16 bg-white">

                    {/* Origin */}
                    <Drawer fixed repositionInputs={false} open={originOpen} onOpenChange={setOriginOpen}>
                        <DrawerTrigger asChild>
                            <div className="flex items-center gap-4 pb-4 border-b border-gray-100 cursor-pointer active:bg-gray-50 transition-colors">
                                <MapPin className="text-gray-400 w-5.5 h-5.5 shrink-0" />
                                <span className="font-semibold text-gray-800 text-[16px] w-full text-left truncate">
                                    {origin.name}
                                </span>
                            </div>
                        </DrawerTrigger>

                        <DrawerContent className={cityDrawerClassName}>
                            <DrawerHeader className="flex flex-row items-center justify-between px-4 py-2">
                                <DrawerTitle className="text-left font-bold text-[18px]">
                                    Kota Keberangkatan
                                </DrawerTitle>
                                <DrawerDescription className="sr-only">Pilih kota keberangkatan</DrawerDescription>

                                <button
                                    onClick={() => setOriginOpen(false)}
                                    className="p-2.5 rounded-full"
                                >
                                    <X className="w-6 h-6 text-gray-600" />
                                </button>
                            </DrawerHeader>


                            <Command className="flex h-full min-h-0 flex-1 flex-col overflow-hidden">
                                <div className="shrink-0 px-3 pb-2">
                                    <CommandInput
                                        placeholder="Cari kota asal..."
                                        className="text-[16px]"
                                    />
                                </div>
                                <CommandList className="min-h-0 flex-1 max-h-none overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                                    <CommandEmpty>Kota tidak ditemukan.</CommandEmpty>
                                    <CommandGroup heading="Pilih kota asal">
                                        {CITIES.map((city) => (
                                            <CommandItem
                                                key={city.code}
                                                value={`${city.name} ${city.code}`}
                                                onSelect={() => {
                                                    setOrigin(city)
                                                    setOriginOpen(false)
                                                }}
                                                className="py-3 px-4 cursor-pointer"
                                            >
                                                <MapPin className="mr-4 h-5 w-5 text-gray-400" />
                                                <div className="flex justify-between w-full items-center">
                                                    <span className="font-bold text-[15px] text-gray-800">
                                                        {city.name}
                                                    </span>
                                                    <span className="text-[13px] font-bold text-gray-400">
                                                        {city.code}
                                                    </span>
                                                </div>
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </CommandList>
                            </Command>
                        </DrawerContent>
                    </Drawer>

                    {/* Destination */}
                    <Drawer fixed repositionInputs={false} open={destOpen} onOpenChange={setDestOpen}>
                        <DrawerTrigger asChild>
                            <div className="flex items-center gap-4 pt-4 cursor-pointer active:bg-gray-50 transition-colors">
                                <Bus className="text-gray-400 w-5.5 h-5.5 shrink-0" />
                                <span className="font-semibold text-gray-800 text-[16px] w-full text-left truncate">
                                    {destination.name}
                                </span>
                            </div>
                        </DrawerTrigger>

                        <DrawerContent className={cityDrawerClassName}>
                            <DrawerHeader className="flex flex-row items-center justify-between px-4 py-2">
                                <DrawerTitle className="text-left font-bold text-[18px]">Kota Tujuan</DrawerTitle>
                                <DrawerDescription className="sr-only">Pilih kota tujuan</DrawerDescription>

                                <button
                                    onClick={() => setDestOpen(false)}
                                    className="p-2.5 rounded-full"
                                >
                                    <X className="w-6 h-6 text-gray-600" />
                                </button>
                            </DrawerHeader>
                            <Command className="flex h-full min-h-0 flex-1 flex-col overflow-hidden">
                                <div className="shrink-0 px-3 pb-2">
                                    <CommandInput
                                        placeholder="Cari kota tujuan..."
                                        className="text-[16px]"
                                    />
                                </div>
                                <CommandList className="min-h-0 flex-1 max-h-none overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                                    <CommandEmpty>Kota tidak ditemukan.</CommandEmpty>
                                    <CommandGroup heading="Pilih kota tujuan">
                                        {CITIES.map((city) => (
                                            <CommandItem
                                                key={city.code}
                                                value={`${city.name} ${city.code}`}
                                                onSelect={() => {
                                                    setDestination(city)
                                                    setDestOpen(false)
                                                }}
                                                className="py-3 px-4 cursor-pointer"
                                            >
                                                <MapPin className="mr-4 h-5 w-5 text-gray-400" />
                                                <div className="flex justify-between w-full items-center">
                                                    <span className="font-bold text-[15px] text-gray-800">{city.name}</span>
                                                    <span className="text-[13px] font-bold text-gray-400">{city.code}</span>
                                                </div>
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </CommandList>
                            </Command>
                        </DrawerContent>
                    </Drawer>
                </div>

                {/* Swap Button on the right */}
                <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center z-10">
                    <div
                        onClick={handleSwap}
                        className="bg-brand p-2.5 rounded-[12px] shadow-sm flex items-center justify-center cursor-pointer transition-colors"
                    >
                        <ArrowUpDown className="text-white w-5 h-5" />
                    </div>
                </div>
            </div>

            {/* Date */}
            <div className="bg-white rounded-[20px] p-4 flex items-center justify-between shadow-sm">
                <Drawer open={dateOpen} onOpenChange={setDateOpen}>
                    <DrawerTrigger asChild>
                        <div className="flex items-center gap-4 outline-none text-left flex-1 cursor-pointer active:opacity-80 transition-opacity">
                            <CalendarIcon className="text-gray-400 w-5.5 h-5.5 shrink-0" />
                            <span className="font-semibold text-gray-800 text-[15px] truncate" suppressHydrationWarning>
                                {date ? format(date, "EEE, d MMM yyyy", { locale: id }) : "Pilih Tanggal"}
                            </span>
                        </div>
                    </DrawerTrigger>
                    <DrawerContent className="pb-6">
                        <DrawerHeader className="flex flex-row items-center justify-between px-4 py-2">
                            <DrawerTitle className="text-left font-bold text-[18px]">Pilih Tanggal Keberangkatan</DrawerTitle>
                            <DrawerDescription className="sr-only">Pilih tanggal keberangkatan bus</DrawerDescription>
                            <button
                                onClick={() => setDateOpen(false)}
                                className="p-2.5 rounded-full"
                            >
                                <X className="w-6 h-6 text-gray-600" />
                            </button>
                        </DrawerHeader>
                        <div className="mt-2 w-full px-2">
                            <Calendar
                                className="w-full"
                                mode="single"
                                selected={date}
                                onSelect={(d) => {
                                    if (d) {
                                        setDate(d)
                                        setDateOpen(false)
                                    }
                                }}
                            />
                        </div>
                    </DrawerContent>
                </Drawer>

                <div className="flex bg-[#f4f6f9] rounded-[12px] border border-gray-50 shrink-0 ml-2">
                    <div
                        onClick={setToday}
                        className={`px-3 py-1.5 text-[12px] font-bold rounded-[12px] cursor-pointer transition-colors ${isToday ? 'text-white bg-brand shadow-sm' : 'text-gray-400 active:bg-gray-100'}`}
                    >
                        Hari ini
                    </div>
                    <div
                        onClick={setTomorrow}
                        className={`px-3 py-1.5 text-[12px] font-bold rounded-[12px] cursor-pointer transition-colors ${isTomorrow ? 'text-white bg-brand shadow-sm' : 'text-gray-400 active:bg-gray-100'}`}
                    >
                        Besok
                    </div>
                </div>
            </div>

            {/* Passenger */}
            <Drawer open={passengerOpen} onOpenChange={setPassengerOpen}>
                <DrawerTrigger asChild>
                    <div className="bg-white rounded-[20px] p-4 flex items-center justify-between shadow-sm cursor-pointer active:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4 outline-none">
                            <User className="text-gray-400 w-5.5 h-5.5" />
                            <span className="font-semibold text-gray-800 text-[15px] flex items-center">
                                {passengers.length > 0 ? (
                                    <>
                                        {passengers.length} Penumpang
                                        <span className="text-gray-400 font-medium text-[13px] ml-2 flex items-center gap-1">
                                            <span className="inline-flex items-center gap-0.5 bg-blue-50 text-blue-500 rounded px-1">
                                                <MaleIcon className="w-4 h-4" />
                                                {passengers.filter(p => p.gender === 'male').length}
                                            </span>
                                            <span className="inline-flex items-center gap-0.5 bg-pink-50 text-pink-500 rounded px-1">
                                                <FemaleIcon className="w-4 h-4" />
                                                {passengers.filter(p => p.gender === 'female').length}
                                            </span>
                                        </span>
                                    </>
                                ) : "Penumpang"}
                            </span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                </DrawerTrigger>

                <DrawerContent className="max-h-[90vh] flex flex-col">
                    <DrawerHeader className="flex flex-row items-center justify-between px-4 py-2 border-b border-gray-100/50">
                        <DrawerTitle className="text-left font-bold text-[18px]">
                            Detail Penumpang
                        </DrawerTitle>
                        <DrawerDescription className="sr-only">Atur jumlah dan detail penumpang</DrawerDescription>

                        <button
                            onClick={() => setPassengerOpen(false)}
                            className="p-2.5 rounded-full active:bg-gray-50 transition-colors"
                        >
                            <X className="w-6 h-6 text-gray-600" />
                        </button>
                    </DrawerHeader>

                    {/* COUNTER */}
                    <div className="px-5 py-5 flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="font-bold text-[16px] text-gray-800">
                                Jumlah Penumpang
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={removePassenger}
                                disabled={passengers.length === 0}
                                className="w-9.5 h-9.5 rounded-full flex items-center justify-center border-2 border-gray-200 text-gray-400 disabled:opacity-40 disabled:border-gray-100 disabled:text-gray-300 active:bg-gray-50 transition-colors"
                            >
                                <Minus className="w-5 h-5" />
                            </button>

                            <span className="text-[18px] font-bold w-4 text-center text-gray-800">
                                {passengers.length}
                            </span>

                            <button
                                onClick={addPassenger}
                                className="w-9.5 h-9.5 rounded-full flex items-center justify-center border-2 border-brand-100 text-brand bg-brand-50 active:bg-brand-100 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* LIST PASSENGER */}
                    <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4 pb-8">
                        {passengers.map((p, i) => (
                            <div
                                key={p.id}
                                className="p-2 pl-4 rounded-[16px] border border-gray-100 bg-white shadow-sm flex items-center justify-between gap-3"
                            >
                                <span className="font-bold text-[15px] text-gray-800 whitespace-nowrap">
                                    Penumpang {i + 1}
                                </span>

                                <div className="flex bg-gray-50 p-1.5 rounded-[12px] shrink-0">
                                    <button
                                        onClick={() => updateGender(p.id, "male")}
                                        className={`px-3.5 py-2.5 rounded-[10px] text-[13px] font-bold transition-all duration-200 ${p.gender === "male"
                                            ? "bg-brand-200 text-gray-800 shadow-sm"
                                            : "text-gray-400 active:text-gray-600"
                                            }`}
                                    >
                                        Laki-laki
                                    </button>

                                    <button
                                        onClick={() => updateGender(p.id, "female")}
                                        className={`px-3.5 py-2.5 rounded-[10px] text-[13px] font-bold transition-all duration-200 ${p.gender === "female"
                                            ? "bg-brand-200 text-gray-800 shadow-sm"
                                            : "text-gray-400 active:text-gray-600"
                                            }`}
                                    >
                                        Perempuan
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ACTION */}
                    <div className="px-4 py-4 border-t border-gray-100 bg-white">
                        <button
                            onClick={() => setPassengerOpen(false)}
                            className="w-full h-13 rounded-[16px] bg-brand text-white font-bold text-[16px] transition-colors shadow-[0_8px_20px_rgba(234,62,69,0.25)] flex items-center justify-center active:scale-[0.98]"
                        >
                            Simpan
                        </button>
                    </div>
                </DrawerContent>
            </Drawer>

            {/* Submit Button */}
            <button onClick={handleSearch} className="w-full h-14 rounded-[20px] font-bold text-[17px] text-white bg-brand shadow-[0_8px_20px_rgba(234,62,69,0.25)] flex items-center justify-center gap-2 mt-4 active:scale-[0.98] transition-all relative z-0">
                <Search className="w-5 h-5" />
                Cari Bus
            </button>
        </div>
    )
}
























