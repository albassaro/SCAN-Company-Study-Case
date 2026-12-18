import {sendCustomRequest} from './baseApiService.jsx'


export const authApi =  {
  login (credentials) {
    return sendCustomRequest('/account/login',{
      method: 'POST',
      bodyPayload: credentials
    })
  },
};

