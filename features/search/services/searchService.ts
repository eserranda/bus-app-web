import { searchRepository } from "../repositories/searchRepository"
import { BusClass, BusSearchResult, City, SearchParams } from "../types/search"
import { format } from "date-fns"

export class SearchService {
  async getCities(): Promise<City[]> {
    return searchRepository.getCities()
  }

  async getBusClasses(): Promise<BusClass[]> {
    return searchRepository.getBusClasses()
  }

  async searchBuses(params: SearchParams): Promise<BusSearchResult[]> {
    if (params.origin.code === params.destination.code) {
      throw new Error("Kota asal dan tujuan tidak boleh sama")
    }

    if (params.passengers.length === 0) {
      throw new Error("Minimal 1 penumpang")
    }

    const dateStr = format(params.date, "yyyy-MM-dd")

    const results = await searchRepository.searchBuses({
      originCode: params.origin.code,
      destinationCode: params.destination.code,
      date: dateStr,
    })

    return results
  }
}

export const searchService = new SearchService()

