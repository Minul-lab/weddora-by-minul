export const uploadImage = async (image: File) => {
  const formData = new FormData()
  formData.append("image", image)

  const response = await fetch("/api/images/upload", {
    method: "POST",
    body: formData,
  })

  const result = await response.json()

  if (!response.ok || !result.url) {
    throw new Error(result.message || "Image upload failed.")
  }

  return result.url as string
}
