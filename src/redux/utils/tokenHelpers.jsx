
// +++++ ПОЛУЧИТЬ ВЕСЬ ОБЪЕКТ TOKEN ++++++
export const getTokenData = () => {
  try {
    const savedToken = localStorage.getItem("token")
    return savedToken
      ? JSON.parse(savedToken)
      : null
  } catch (error) {
    console.error('Не удалось прочесть или найти токен', error)
    return null
  }
}

// +++++ ПОЛУЧИТЬ ТОЛЬКО ACCESS TOKEN +++++
export const getAccessToken = () => {
    const tokenData = getTokenData()
    return tokenData?.accessToken || null
}

// +++++ ИСТЕК ЛИ СРОК ГОДНОСТИ ТОКЕНА? +++++
export const isTokenValid = () =>{
  const tokenData = getTokenData()

  if(!tokenData) return false

  return (new Date(tokenData.expire)>new Date())
}

//  +++++ СОХРАНИТЬ ТОКЕН В LOCALSTORAGE +++++
export const saveToken = (tokenData) => {
  localStorage.setItem('token',JSON.stringify(tokenData))
};

//  +++++ УДАЛИТЬ ТОКЕН ИЗ LOCALSTORAGE +++++
export const removeToken = ()=>{
  localStorage.removeItem("token");
}