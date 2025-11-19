import toast from 'react-hot-toast'
import ToastCard from '../../app/components/molecules/ToastCard'

type ToastType = 'success' | 'error'

export const showToast = (message: string, type: ToastType) => {
  toast.custom((t) => <ToastCard t={t} title={message} type={type} />, {
    duration: 3000,
  })
}
