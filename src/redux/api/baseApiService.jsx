import {getAccessToken} from '../utils/tokenHelpers.jsx'

const BASE_URL = 'https://gateway.scan-interfax.ru/api/v1'

//  +++++++++++++ КАСТОМНАЯ ФУНКЦИЯ-ШАБЛОН ДЛЯ ВСЕХ ЗАПРОСОВ +++++++++++++++


// Custom Error класс, чтобы createAsyncThunk и JS адекватно читали стек вызовов
class ApiError extends Error {
  constructor({status, type, serverMessage, data}) {
    super(serverMessage || type);
    this.name = 'ApiError';
    this.status = status;
    this.type = type;
    this.serverMessage = serverMessage;
    this.data = data;
  }
}

// ============ БЛОК СТАТУСОВ ОШИБОК =============
const errorStatusToType = (status) => {
  if (status === 401) return 'AUTH_ERROR'
  if (status === 400 || status === 422) return 'VALIDATION_ERROR'
  if (status === 429) return 'TOO_MANY_REQUESTS'
  if (status >= 500) return 'SERVER_ERROR'
  if (status === 0) return 'NETWORK_ERROR'

  return 'UNKNOWN_ERROR'
}

export const sendCustomRequest = async (endpoint, options = {}) => {
  const {method = 'GET', bodyPayload = null} = options

  /* ПОЛУЧАЕМ ACCESS TOKEN  */
  let token = getAccessToken()

  const hasBody = bodyPayload !== null && method !== 'GET' || method !== 'DELETE';

  try {

    const response = await fetch(BASE_URL + endpoint, {
      method,
      headers: {
        // ПРИКРЕПЛЯЕМ Content-Type ЕСЛИ МЕТОД ОТЛИЧНЫЙ ОТ GET
        ...(hasBody ? {"Content-Type": "application/json"} : {}),
        // ПРИКРЕПЛЯЕМ ACCESS TOKEN ЕСЛИ ОН ЕСТЬ
        ...(token ? {"Authorization": `Bearer ${token}`} : {})
      },
      body:
      // ПРИКРЕПЛЯЕМ body ЕСЛИ МЕТОД ПОДРАЗУМЕВАЕТ ОТПРАВКУ ДАННЫХ
        hasBody
          ? JSON.stringify(bodyPayload)
          : undefined
    })

    // Безопасное чтение JSON (работает, даже если сервер вернул пустой ответ)
    let responseData = null;
    try {
      responseData = await response.json()
    }catch{
      responseData = null
    }

    // ====== УСПЕХ =======
    if (response.ok) {
      return responseData
    }

    // ============ БЛОК ОБРАБОТКИ ОШИБОК =============
    // ВЫБРАСЫВАЕМ ApiError ЧТОБЫ createAsyncThunk ГРАМОТНО ЕЕ ПРОЧИТАЛ
    throw new ApiError({
      status: response.status,
      type: errorStatusToType(response.status),
      serverMessage: responseData?.message || responseData?.error || null,
      data: responseData
    })
  } catch(error)  {

    if(error.type){

      throw error
    }

    // ВЫБРАСЫВАЕМ ЧТО ПРОБЛЕМА С СОЕДИНЕНИЕМ
    throw new ApiError({
      status:0,
      type:'NETWORK_ERROR',
      serverMessage:null,
      data: null
    })
  }
};