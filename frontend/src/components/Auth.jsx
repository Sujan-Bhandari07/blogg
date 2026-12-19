import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import Loader from './Loader'
import { useGetuserQuery, userApi } from '../services/Userapi'
import { blogApi } from '../services/Blogapi'
import { logout } from '../services/Userslice'


const Auth = ({children}) => {


  const navigate = useNavigate()
  const location = useLocation()
  const { isauth } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const { isLoading, isError, error } = useGetuserQuery(undefined, { skip: !isauth })

  useEffect(() => {
    if (isError && (error?.status === 401 || error?.status === 403)) {
      dispatch(logout())
      dispatch(userApi.util.resetApiState())
      dispatch(blogApi.util.resetApiState())
      return
    }

    if (isError) {
      toast.error(error?.data?.message || 'Unable to verify your session')
    }
  }, [dispatch, error, isError])

  useEffect(() => {
    if (!isauth && location.pathname !== '/login') {
      navigate('/login', { replace: true })
    } else if (isauth && location.pathname === '/login') {
      navigate('/', { replace: true })
    }
  }, [isauth, location.pathname, navigate]);

  if (isauth && isLoading) return <Loader />

  return (
<>
{children}
</>
  )
}

export default Auth