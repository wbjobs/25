/* global process */
export const getDataFromCovalentAPI = (URL) => {
  let headers = new Headers()
  const authString = `${process.env.REACT_APP_COVALENT_API_KEY}:`
  headers.set('Authorization', 'Basic ' + btoa(authString))
  return fetch(URL, { method: 'GET', headers: headers }).then((resp) => {
    if (resp.status === 200) return resp.json()
    return resp.text().then((body) => {
      throw new Error(`Invalid response: ${resp.status} ${resp.statusText} - ${body}`)
    })
  })
}
