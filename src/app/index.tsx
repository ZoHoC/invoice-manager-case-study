import React from 'react'
import { createRoot } from 'react-dom/client'
import { ApiProvider } from '../api'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import CustomRouterProvider from './router'
import { getCookie, setCookie } from '../utils/functions/cookie.function'
import './global.scss'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'react-hot-toast'

const domRoot = document.getElementById('root')
const root = createRoot(domRoot!)
const queryClient = new QueryClient()

// in real app this would happen during auth
let token = getCookie('auth_token')
if (!token) {
  token = '44aa48d7-dace-4c7f-814c-ed2a85fee3bd'
  setCookie('auth_token', token)
}

root.render(
  <React.StrictMode>
    <ApiProvider url={process.env.REACT_APP_API_URL || ''} token={token}>
      <QueryClientProvider client={queryClient}>
        <Toaster /> {/*Toaster must be before Router*/}
        <CustomRouterProvider />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ApiProvider>
  </React.StrictMode>
)
