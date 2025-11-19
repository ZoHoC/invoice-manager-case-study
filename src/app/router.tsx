import { useQueryClient } from '@tanstack/react-query'
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import GlobalErrorPage from './components/pages/GlobalErrorPage'
import OverviewPage from './components/pages/OverviewPage'
import { overviewLoader } from './components/pages/OverviewPage/OverviewPage'
import { useApi } from '../api'
import InvoiceCreatePage from './components/pages/InvoiceCreatePage'
import InvoiceEditPage, {
  invoiceEditLoader,
} from './components/pages/InvoiceEditPage/InvoiceEditPage'
import InvoiceReadPage from './components/pages/InvoiceReadPage'
import { invoiceReadLoader } from './components/pages/InvoiceReadPage/InvoiceReadPage'

const CustomRouterProvider = () => {
  const queryClient = useQueryClient()
  const api = useApi()

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route errorElement={<GlobalErrorPage />}>
        <Route
          index
          path='/'
          element={<OverviewPage />}
          loader={overviewLoader(queryClient, api)}
        />
        <Route path='/invoice/create' element={<InvoiceCreatePage />} />
        <Route
          path='/invoice/:id/edit'
          element={<InvoiceEditPage />}
          loader={invoiceEditLoader(queryClient, api)}
        />
        <Route
          path='/invoice/:id'
          element={<InvoiceReadPage />}
          loader={invoiceReadLoader(queryClient, api)}
        />
      </Route>
    )
  )

  return <RouterProvider router={router} />
}

export default CustomRouterProvider
