export async function getApi(url) {
    const data  = await fetch(url);
    if (!data.ok) {
        throw new Error (" Sokmething went Wrong Try again after Some time")
    }
  return data.json()
}