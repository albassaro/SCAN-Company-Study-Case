import {transformSearchFormData} from '../transformers/searchTransformer.jsx'
import {sendCustomRequest} from './baseApiService.jsx'

export const searchApi =  {
    searchObjects (formData) {
      return sendCustomRequest('/objectsearch',{
        method: 'POST',
        bodyPayload: transformSearchFormData(formData)
      })
    },

    searchHistogram (formData){
      return sendCustomRequest('/objectsearch/histograms',{
        method: 'POST',
        bodyPayload: transformSearchFormData(formData)
      })
    },

    searchDocuments (ids) {
      return sendCustomRequest('/documents',{
        method: 'POST',
        bodyPayload: {
          ids: ids
        }
      })
    },
};

