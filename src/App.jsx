import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {Route, Routes} from "react-router";
import Layout from "./components/Layout";
import {ProtectedRoute} from './components/ProtectedRoute.jsx'
import Authorization from "./pages/Authorization.jsx";
import Home from "./pages/Home";
import ResultSearch from "./pages/ResultSearch";
import Search from "./pages/Search";
import {
  getAccountInfo,
  setAuthenticated
} from './redux/slices/user/user.slice.jsx'
import {isTokenValid} from './redux/utils/tokenHelpers.jsx'


function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => state.user.userIsAuthenticated);


  // ИНИЦИАЛИЗАЦИЯ ПРИ ПЕРВОМ РЕНДЕРЕ (ФЛАГ ВОШЕЛ ПОЛЬЗОВАТЕЛЬ ИЛИ НЕТ)
  useEffect(() => {
    dispatch(setAuthenticated(isTokenValid()))
  }, [dispatch]);

  // РАБОТАЕТ, НАПРИМЕР, КОГДА ПЕРЕЗАГРУЗКА СТРАНИЦЫ ИЛИ ПОСЛЕ УСПЕШНОГО ВХОДА.
  // ЗАГРУЖАЕТ ДАННЫЕ АККАУНТА
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getAccountInfo())
    }
  }, [isAuthenticated, dispatch])


  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<Layout />}
        >
          <Route
            index
            element={<Home />}
          />
          <Route
            path="authorization"
            element={<Authorization />}
          />
          <Route element={<ProtectedRoute />}>
            <Route
              path="search"
              element={<Search />}
            />
            <Route
              path="resultSearch"
              element={<ResultSearch />}
            />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
