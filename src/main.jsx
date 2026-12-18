import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import React from 'react'
// import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const h1 = ReactDOM.createRoot(document.getElementById('root')).render(<App/>)
