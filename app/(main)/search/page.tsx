import { format } from "date-fns"
import { id } from "date-fns/locale"

import { searchService } from "@/features/search/services/searchService"
import { CITIES } from "@/features/search/data/cities"
import { BusTicketCard } from "@/features/search/components/BusTicketCard"
import { SearchBackButton } from "@/features/search/components/SearchBackButton"
import { MoveRight } from "lucide-react"
import type { Passenger } from "@/features/search/types/search"

type SearchPageProps = {
  searchParams: Promise<{
    origin?: string
    destination?: string
    date?: string
    passengers?: string
  }>
}

const formatSearchDate = (value: string) => {
  const date = new Date(value + "T00:00:00")
  return format(date, "EEE, d MMM yyyy", { locale: id })
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams

  const originCode = params.origin ?? "MKS"
  const destinationCode = params.destination ?? "TRJ"
  const dateStr = params.date ?? new Date().toISOString().split("T")[0]
  const passengersCount = Number(params.passengers ?? "1")

  const originCity = CITIES.find((city) => city.code === originCode) ?? { name: originCode, code: originCode }
  const destinationCity = CITIES.find((city) => city.code === destinationCode) ?? { name: destinationCode, code: destinationCode }

  const passengers: Passenger[] = Array.from({ length: passengersCount }, (_, idx) => ({
    id: idx + 1,
    gender: "male" as const,
  }))

  let results: Awaited<ReturnType<typeof searchService.searchBuses>> = []
  let errorMessage: string | null = null

  try {
    results = await searchService.searchBuses({
      origin: originCity,
      destination: destinationCity,
      date: new Date(dateStr + "T00:00:00"),
      passengers,
    })
  } catch (err) {
    errorMessage = err instanceof Error ? err.message : "Gagal mencari tiket"
  }

  return (
    <main className="min-h-screen bg-[#f4f6f9]">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white px-3 py-2 shadow-sm">
        <div className="relative mx-auto flex w-full max-w-4xl items-center">
          <SearchBackButton />
          <div className="absolute left-0 right-0 text-center pointer-events-none">
            <h1 className="flex items-center justify-center gap-3 text-[16px] font-semibold leading-5 text-gray-900">
              {originCity.name}
              <MoveRight className="h-4 w-4 shrink-0 text-gray-400" />
              {destinationCity.name}
            </h1>
            <p className="truncate text-[13px] font-medium leading-4 text-gray-500">
              {formatSearchDate(dateStr)} • {passengersCount} penumpang
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-4xl space-y-4 px-4 py-3 md:px-6">
        {errorMessage ? (
          <div className="rounded-[22px] bg-brand-50 p-6 text-center font-medium text-red-600 shadow-sm">
            {errorMessage}
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-[22px] bg-white p-6 text-center text-gray-500 shadow-sm">
            Belum ada tiket untuk rute ini.
          </div>
        ) : (
          <div className="space-y-3">
            {results.map((ticket) => (
              <BusTicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

