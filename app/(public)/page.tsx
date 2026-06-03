import Hero from "@/features/home/components/Hero"
import BusClass from "@/features/search/components/BusClass"
import RecentSearch from "@/features/home/components/RecentSearch"
import SearchForm from "@/features/search/components/SearchForm"

export default function HomePage() {
    return (
        <main className="bg-[#f4f6f9] min-h-screen relative pb-28 font-sans">
            <Hero />
            <div className="bg-[#f4f6f9] rounded-t-[20px] -mt-15 relative z-10 px-4 pt-4 flex flex-col gap-6">
                <SearchForm />
                <BusClass />
                <RecentSearch />
            </div>
        </main>
    )
}
