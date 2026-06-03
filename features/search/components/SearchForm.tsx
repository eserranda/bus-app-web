"use client"

import { useSearchForm } from "@/features/search/hooks/useSearchForm"
import SearchFormMobile from "./SearchFormMobile"
import SearchFormDesktop from "./SearchFormDesktop"

export default function SearchForm() {
    const searchForm = useSearchForm();

    return (
        <div className="w-full relative z-10">
            {/* Mobile View */}
            <div className="md:hidden block">
                <SearchFormMobile {...searchForm} />
            </div>

            {/* Desktop View */}
            <div className="hidden md:block">
                <SearchFormDesktop {...searchForm} />
            </div>
        </div>
    )
}

