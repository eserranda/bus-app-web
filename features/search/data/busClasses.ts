// features/search/data/busClasses.ts
// Data kelas bus yang tersedia (sementara hardcoded, nanti dari API)

import { BusClass } from "../types/search"

export const BUS_CLASSES: BusClass[] = [
  {
    id: "executive",
    name: "Executive",
    description: "Kursi premium",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&q=80"
  },
  {
    id: "vip",
    name: "VIP",
    description: "Legroom luas",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&q=80"
  },
  {
    id: "sleeper",
    name: "Sleeper",
    description: "Kursi tidur",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&q=80"
  },
  {
    id: "economy",
    name: "Ekonomi",
    description: "Harga terjangkau",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&q=80"
  }
]

