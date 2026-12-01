"use client"

import Image from "next/image"

type ImageFileInputProps = {
  id: string
  currentImage?: string | null
  onChange: (file: File | null) => void
}

export default function ImageFileInput({
  id,
  currentImage,
  onChange,
}: ImageFileInputProps) {
  return (
    <div className="space-y-3">
      {currentImage && (
        <Image
          src={currentImage}
          alt="Current image"
          width={80}
          height={80}
          unoptimized
          className="h-20 w-20 rounded-full border border-[#E5DED2] object-cover"
        />
      )}

      <input
        id={id}
        type="file"
        accept="image/*"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        className="block w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F2] px-3 py-3 text-sm text-[#302D29] file:mr-4 file:rounded-lg file:border-0 file:bg-[#123D30] file:px-4 file:py-2 file:font-semibold file:text-white"
      />
      <p className="text-xs text-[#8C918A]">Choose an image smaller than 8 MB.</p>
    </div>
  )
}
