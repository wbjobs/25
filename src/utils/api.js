export const getDataFromCovalentAPI = async (URL) => {
  let headers = new Headers()
  const authString = `${process.env.REACT_APP_COVALENT_API_KEY}:`
  headers.set('Authorization', 'Basic ' + btoa(authString))

  let resp
  try {
    resp = await fetch(URL, { method: 'GET', headers: headers })
  } catch (networkError) {
    throw new Error(`Covalent API request failed: ${networkError.message}`)
  }

  if (!resp.ok) {
    let body = ''
    try {
      body = await resp.text()
    } catch (_) {
      // ignore parse failure
    }
    throw new Error(`Covalent API error: status ${resp.status} ${resp.statusText}${body ? ' | ' + body : ''}`)
  }

  try {
    return await resp.json()
  } catch (parseError) {
    throw new Error(`Covalent API error: failed to parse JSON response (status ${resp.status})`)
  }
}
