import {useSelector} from 'react-redux'
import {Navigate, Outlet} from 'react-router'

export const ProtectedRoute = () => {
  const isAuth = useSelector(state => state.user.userIsAuthenticated)

  if(!isAuth) return <Navigate to='/authorization' replace />

  return <Outlet/>

};

