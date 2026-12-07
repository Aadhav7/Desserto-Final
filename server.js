import express from 'express'
import backendApp from './backend/server.js'

// Vercel detects this root-level Express entry point and deploys the backend
// as one function. All existing /api routes remain defined in backend/server.js.
const app = express()
app.use(backendApp)

export default app
