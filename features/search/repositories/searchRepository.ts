import { BUS_CLASSES } from "../data/busClasses"
import { CITIES } from "../data/cities"
import { BusClass, BusSearchResult, City } from "../types/search"

export type BusSearchQuery = {
  originCode: string
  destinationCode: string
  date: string
}

const BUS_IMAGES = {
  executive: [
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80",
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80",
    "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=600&q=80",
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80",
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80",
  ],
  vip: [
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80",
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80",
  ],
  sleeper: [
    "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=600&q=80",
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80",
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80",
  ],
  economy: [
    "https://images.unsplash.com/photo-1506901436984-73a61458f262?w=600&q=80",
  ],
}

// Data dummy tiket untuk simulasi hasil pencarian
const MOCK_BUS_RESULTS: BusSearchResult[] = [
  {
    id: "bus-001",
    operatorName: "Bintang Timur",
    className: "Executive",
    originCode: "MKS",
    destinationCode: "TRJ",
    departureTime: "08:00",
    arrivalTime: "15:00",
    duration: "7j 0m",
    price: 285000,
    facilities: ["wifi", "power_outlet", "tv", "toilet", 'ac', 'blanket', 'snack'],
    seatsLeft: 8,
    images: BUS_IMAGES.executive,
  },
  {
    id: "bus-002",
    operatorName: "Sulawesi Raya",
    className: "VIP",
    originCode: "MKS",
    destinationCode: "TRJ",
    departureTime: "10:30",
    arrivalTime: "18:00",
    duration: "7j 30m",
    price: 325000,
    facilities: ["wifi", "power_outlet", "snack"],
    seatsLeft: 5,
    images: BUS_IMAGES.vip,
  },
  {
    id: "bus-003",
    operatorName: "Nusantara Sleeper",
    className: "Sleeper",
    originCode: "MKS",
    destinationCode: "TRJ",
    departureTime: "20:00",
    arrivalTime: "05:30",
    duration: "9j 30m",
    price: 450000,
    facilities: ["wifi", "power_outlet", "tv", "blanket", "toilet"],
    seatsLeft: 3,
    images: BUS_IMAGES.sleeper,
  },
  {
    id: "bus-004",
    operatorName: "Lintas Ekonomi",
    className: "Ekonomi",
    originCode: "MKS",
    destinationCode: "PLP",
    departureTime: "07:15",
    arrivalTime: "13:30",
    duration: "6j 15m",
    price: 195000,
    facilities: ["power_outlet", "tv"],
    seatsLeft: 12,
    images: BUS_IMAGES.economy,
  },
]

export class SearchRepository {
  async getCities(): Promise<City[]> {
    return Promise.resolve(CITIES)
  }

  async getBusClasses(): Promise<BusClass[]> {
    return Promise.resolve(BUS_CLASSES)
  }

  async searchBuses(query: BusSearchQuery): Promise<BusSearchResult[]> {
    const filtered = MOCK_BUS_RESULTS.filter(
      (item) => item.originCode === query.originCode && item.destinationCode === query.destinationCode
    )

    return Promise.resolve(filtered)
  }
}

export const searchRepository = new SearchRepository()

