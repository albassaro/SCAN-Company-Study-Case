export const getCommonErrorMessage = (error) => {
  switch (error?.type) {
    case 'AUTH_ERROR':
      return 'Ошибка авторизации'
    case 'SERVER_ERROR':
      return 'Сервис временно недоступен'
    case 'NETWORK_ERROR':
      return 'Не удалось подключиться к серверу'
    default :
      return 'Произошла непредвиденная ошибка'
  }
}


export const getAuthErrorMessage = (error) => {
  if(error?.serverMessage) return error.serverMessage

  switch (error?.type) {
    case "AUTH_ERROR":
      return 'Неверный логин или пароль'
    default:
      return getCommonErrorMessage(error)
  }
}


// export const getAccountInfoErrorMessage = (error) => {
//
// }
//
//
// export const getSearchErrorMessage = (error) => {
//
// }

