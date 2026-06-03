"use client"

// Komponen client untuk tiap card tiket bus yang memiliki thumbnail dan modal galeri.
// Dipisahkan dari page server agar interaksi carousel & swipe tetap berjalan.

import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, X } from "lucide-react"

import { BusFacility, BusSearchResult } from "@/features/search/types/search"

const FACILITY_LABEL: Record<BusFacility, string> = {
  wifi: "WiFi",
  ac: "AC",
  power_outlet: "Colokan",
  tv: "TV",
  toilet: "Toilet",
  snack: "Snack",
  blanket: "Selimut",
}

// Formatter manual agar hasil harga identik di server dan browser.
// Intl currency bisa beda spasi prefix Rp sehingga memicu hydration mismatch.
const formatPrice = (value: number) => "Rp" + value.toLocaleString("id-ID")

export function BusTicketCard({ ticket }: { ticket: BusSearchResult }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const openImage = (index: number) => {
    setActiveIndex(index)
    setModalOpen(true)
  }

  const goNext = () =>
    setActiveIndex((prev) => Math.min(prev + 1, ticket.images.length - 1))

  const goPrev = () => setActiveIndex((prev) => Math.max(prev - 1, 0))

  // Swipe mobile untuk carousel image.
  const onTouchStart = (clientX: number) => setTouchStartX(clientX)
  const onTouchEnd = (clientX: number) => {
    if (touchStartX === null) return
    const delta = clientX - touchStartX
    if (delta < -40) goNext()
    if (delta > 40) goPrev()
    setTouchStartX(null)
  }

  const maxThumbs = 4
  const visibleThumbs = ticket.images.slice(0, maxThumbs)
  const extraCount = ticket.images.length - maxThumbs

  return (
    <article className="rounded-[22px] bg-white p-4 shadow-sm">
      {/* Header card: kelas dan harga dibuat beda hirarki agar harga lebih dominan. */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[18px] font-extrabold leading-5 text-gray-900">{ticket.className}</h2>
          <p className="mt-0.5 text-xs font-medium text-gray-500">18 kursi</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[18px] font-extrabold leading-5 text-gray-900">{formatPrice(ticket.price)}</p>
          <p className="mt-0.5 text-[11px] font-medium text-gray-400">/ org</p>
        </div>
      </div>

      {/* Timeline dibuat lebih lega, sementara garis durasi dipanjangkan mendekati jam kiri/kanan. */}
      <div className="mt-4 grid grid-cols-[70px_1fr_70px] items-center gap-3 text-center">
        <div className="text-left">
          <p className="text-[17px] font-extrabold leading-5 text-gray-900">{ticket.departureTime}</p>
          <p className="mt-1 text-xs font-medium text-gray-500">{ticket.originCode}</p>
        </div>

        <div className="flex min-w-0 items-center gap-2 px-1">
          <div className="h-px flex-1 bg-gray-300" />
          <span className="shrink-0 rounded-full bg-gray-50 px-2 py-1 text-[11px] font-bold text-gray-500">
            {ticket.duration}
          </span>
          <div className="h-px flex-1 bg-gray-300" />
        </div>

        <div className="text-right">
          <p className="text-[17px] font-extrabold leading-5 text-gray-900">{ticket.arrivalTime}</p>
          <p className="mt-1 text-xs font-medium text-gray-500">{ticket.destinationCode}</p>
        </div>
      </div>

      {/* Divider memisahkan timeline dengan fasilitas agar card lebih mudah discan. */}
      <div className="my-4 h-px bg-gray-100" />

      <div className="flex flex-wrap gap-2">
        {ticket.facilities.map((facility) => (
          <span key={facility} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand">
            {FACILITY_LABEL[facility]}
          </span>
        ))}
      </div>

      {/* Thumbnail diperkecil supaya card tidak terlalu panjang dan scroll tetap ringan. */}
      {ticket.images.length > 0 && (
       <div className="mt-3 flex gap-2 overflow-x-auto pb-2.5 
        ">
          {visibleThumbs.map((img, idx) => (
            <button
              key={img + idx}
              className="relative h-13 w-18 shrink-0 overflow-hidden rounded-lg"
              onClick={() => openImage(idx)}
            >
              <Image src={img} alt={"Foto bus " + (idx + 1)} fill sizes="72px" className="object-cover" />
            </button>
          ))}
          {extraCount > 0 && (
            <button
              className="flex h-13 w-18 shrink-0 items-center justify-center rounded-lg bg-gray-900/60 text-xs font-bold text-white"
              onClick={() => openImage(maxThumbs)}
            >
              +{extraCount} more
            </button>
          )}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="rounded-xl bg-amber-50 px-3 py-2">
          <p className="text-[13px] font-bold text-amber-700">Sisa kursi: {ticket.seatsLeft}</p>
        </div>
        <button className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">
          Pilih Tiket
        </button>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/90">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-xs font-semibold text-white">
              {activeIndex + 1} / {ticket.images.length}
            </span>
            <button onClick={() => setModalOpen(false)} className="rounded-full p-2 text-white">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-2"
            onTouchStart={(event) => onTouchStart(event.touches[0].clientX)}
            onTouchEnd={(event) => onTouchEnd(event.changedTouches[0].clientX)}
          >
            <Image
              key={ticket.images[activeIndex]}
              src={ticket.images[activeIndex]}
              alt={"Foto bus " + (activeIndex + 1)}
              fill
              sizes="100vw"
              className="object-contain transition-opacity duration-300"
            />

            {/* Tombol carousel diletakkan di sisi gambar agar mudah dijangkau di fullscreen. */}
            <button
              onClick={goPrev}
              disabled={activeIndex === 0}
              className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white  disabled:opacity-30"
              aria-label="Gambar sebelumnya"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goNext}
              disabled={activeIndex === ticket.images.length - 1}
              className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white disabled:opacity-30"
              aria-label="Gambar berikutnya"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </article>
  )
}






