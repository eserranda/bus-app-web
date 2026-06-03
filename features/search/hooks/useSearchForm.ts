import { useState } from "react"
import { addDays, format, parseISO } from "date-fns"
import { City, Passenger } from "../types/search"
import { CITIES } from "../data/cities"

// Tanggal default form dibuat sebagai konstanta string agar server dan client memakai nilai awal yang sama.
// Ini membuat field tanggal langsung terisi hari ini tanpa memicu hydration mismatch.
const DEFAULT_SEARCH_DATE = format(new Date(), "yyyy-MM-dd")

const createDefaultSearchDate = () => parseISO(DEFAULT_SEARCH_DATE)

export function useSearchForm() {
  const [origin, setOrigin] = useState<City>(CITIES[0])
  const [destination, setDestination] = useState<City>(CITIES[1])
  const [date, setDate] = useState<Date | undefined>(createDefaultSearchDate)
  const [passengers, setPassengers] = useState<Passenger[]>([])

  // UI state untuk drawer/modal
  const [originOpen, setOriginOpen] = useState(false)
  const [destOpen, setDestOpen] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const [passengerOpen, setPassengerOpen] = useState(false)

  const handleSwap = () => {
    const temp = origin
    setOrigin(destination)
    setDestination(temp)
  }

  const setToday = () => setDate(createDefaultSearchDate())
  const setTomorrow = () => setDate(addDays(createDefaultSearchDate(), 1))

  const isToday = date && format(date, "yyyy-MM-dd") === DEFAULT_SEARCH_DATE
  const isTomorrow = date && format(date, "yyyy-MM-dd") === format(addDays(createDefaultSearchDate(), 1), "yyyy-MM-dd")

  const addPassenger = () => {
    setPassengers((prev) => [
      ...prev,
      { id: Date.now(), gender: "male" } // Gender default adalah laki-laki
    ])
  }

  const removePassenger = () => {
    setPassengers((prev) => prev.slice(0, -1))
  }

  const updateGender = (id: number, gender: "male" | "female") => {
    setPassengers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, gender } : p))
    )
  }

  return {
    origin,
    setOrigin,
    destination,
    setDestination,
    date,
    setDate,
    originOpen,
    setOriginOpen,
    destOpen,
    setDestOpen,
    dateOpen,
    setDateOpen,
    passengerOpen,
    setPassengerOpen,
    passengers,
    setPassengers,
    handleSwap,
    setToday,
    setTomorrow,
    isToday,
    isTomorrow,
    addPassenger,
    removePassenger,
    updateGender
  }
}

export type SearchFormState = ReturnType<typeof useSearchForm>

