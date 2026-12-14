const API_URL = import.meta.env.VITE_API_URL
const PROJECT_KEY = import.meta.env.VITE_PROJECT_KEY

// fonction de base qu'on utilise pour tous les appels à l'api
async function callApi(endpoint, method = 'GET', body = null) {
  const headers = {
    'Content-Type': 'application/json',
    'X-Project-Key': PROJECT_KEY,
  }

  // si l'utilisateur est connecté on envoie aussi son token
  const token = localStorage.getItem('token')
  if (token) {
    headers['X-Auth-Token'] = token
  }

  const options = { method, headers }
  if (body) {
    options.body = JSON.stringify(body)
  }

  const response = await fetch(API_URL + endpoint, options)
  const data = await response.json()

  // en cas d'erreur l'api renvoie success: false avec un message
  if (!response.ok || data.success === false) {
    throw new Error(data.message || 'Erreur ' + response.status)
  }

  return data
}

export function apiGet(endpoint) {
  return callApi(endpoint)
}

export function apiPost(endpoint, body) {
  return callApi(endpoint, 'POST', body)
}
