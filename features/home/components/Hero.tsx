import Image from "next/image"

export default function Hero() {
    return (
        <div className="sticky top-0 h-65 md:h-50 w-full">
            <Image
                src="/images/banner/banner_4.jpg"
                alt="Banner"
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0256B4]/60 via-transparent to-transparent" />
        </div>
    )
}

