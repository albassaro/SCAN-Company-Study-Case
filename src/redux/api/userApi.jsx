import {sendCustomRequest} from './baseApiService.jsx'


export const userApi =  {
  getAccountInfo () {
      return sendCustomRequest('/account/info')
    },
};

