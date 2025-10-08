async function uploadToS3(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`https://birla-api.bootsonground.app/common/upload`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    throw new Error(`Upload failed: ${await response.text()}`)
  }

  const url = await response.text()
  return url // adjust if your backend returns a different shape
}

export default uploadToS3
