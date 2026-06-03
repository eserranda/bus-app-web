export type City = {
  name: string
  code: string
}

export type Passenger = {
  id: number
  gender: "male" | "female"
}

export type SearchParams = {
  origin: City
  destination: City
  date: Date
  passengers: Passenger[]
}

export type BusClass = {
  id: string
  name: string
  description: string
  imageUrl: string
}

// Fasilitas yang tersedia di bus
export type BusFacility = "wifi" | "power_outlet" | "tv" | "toilet" | "snack" | "blanket" | "ac"

// Hasil tiket bus untuk halaman pencarian
export type BusSearchResult = {
  id: string
  operatorName: string
  className: string
  originCode: string
  destinationCode: string
  departureTime: string
  arrivalTime: string
  duration: string
  price: number
  facilities: BusFacility[]
  seatsLeft: number
  // Thumbnail bus yang akan digunakan di galeri tiket
  images: string[]
}

