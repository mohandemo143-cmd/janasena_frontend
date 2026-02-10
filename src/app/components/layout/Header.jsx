'use client'

import Image from 'next/image'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 h-17 w-full bg-white border-b relative flex items-center justify-center">

      {/* Left Logo */}
      <div className="absolute left-5 w-12 h-17 flex items-center justify-center rounded-full bg-white">
        <Image
          src="/resized image.jpg"
          alt="Left Logo"
          fill
          className="object-contain p-1.5"
          priority
        />
      </div>

      {/* Center Title */}
      <h1 className="text-lg font-semibold text-red-700">
        Janasena Party
      </h1>

      {/* Right Logo */}
      <div className="absolute right-5 w-17 h-17 flex items-center justify-center rounded-full bg-white">
        <Image
          src="/Jana Sena Logo.jpg"
          alt="Right Logo"
          fill
          className="object-contain scale-95 translate-x-[1px]"
        />
      </div>

    </header>
  )
}
