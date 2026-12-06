import axios from 'axios'

const api = axios.create({
    // Use the same Vercel domain in production; local .env can still point to localhost.
    baseURL: import.meta.env.VITE_BASE_URL || ''
})

export default api;
