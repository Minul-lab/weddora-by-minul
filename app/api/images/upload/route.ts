import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"

export async function POST(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    return NextResponse.json({ message: "Please sign in first." }, { status: 401 })
  }

  const apiKey = process.env.NEXT_IMGBB_API_KEY
  if (!apiKey) {
    return NextResponse.json({ message: "Image uploads are not configured." }, { status: 500 })
  }

  const formData = await request.formData()
  const image = formData.get("image")

  if (!(image instanceof File)) {
    return NextResponse.json({ message: "Please choose an image file." }, { status: 400 })
  }

  if (!image.type.startsWith("image/")) {
    return NextResponse.json({ message: "The selected file must be an image." }, { status: 400 })
  }

  if (image.size > 8 * 1024 * 1024) {
    return NextResponse.json({ message: "The image must be smaller than 8 MB." }, { status: 400 })
  }

  try {
    const imgbbFormData = new FormData()
    imgbbFormData.append("image", image)

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: imgbbFormData,
    })

    const result = await response.json()

    if (!response.ok || !result.success || !result.data?.url) {
      return NextResponse.json({ message: "ImgBB could not upload the image." }, { status: 502 })
    }

    return NextResponse.json({ url: result.data.url })
  } catch {
    return NextResponse.json({ message: "Image upload failed. Please try again." }, { status: 502 })
  }
}
