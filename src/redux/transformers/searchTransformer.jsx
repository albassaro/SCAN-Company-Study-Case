// ++++++ Вспомогательная функция для трансформации плоских данных из
// формы в глубокую структуру JSON, которую требует API Скан-Интерфакс.
// ++++++

export const transformSearchFormData = (formData) => {
  if (!formData) return null
  return {
    "issueDateInterval": {
      "startDate": formData.startDate, "endDate": formData.endDate
    },
    "searchContext": {
      "targetSearchEntitiesContext": {
        "targetSearchEntities": [{
          "type": "company",
          "sparkId": null,
          "entityId": null,
          "inn": formData.inn,
          "maxFullness": formData.maxFullness || false,
          "inBusinessNews": formData.inBusinessNews || null
        }],
        "onlyMainRole": formData.onlyMainRole || false,
        "tonality": formData.tonality || "any",
        "onlyWithRiskFactors": formData.onlyWithRiskFactors || false,
        "riskFactors": {
          "and": [], "or": [], "not": []
        },
        "themes": {
          "and": [], "or": [], "not": []
        }
      }, "themesFilter": {
        "and": [], "or": [], "not": []
      }
    },
    "searchArea": {
      "includedSources": [],
      "excludedSources": [],
      "includedSourceGroups": [],
      "excludedSourceGroups": []
    },
    "attributeFilters": {
      "excludeTechNews": formData.excludeTechNews || false,
      "excludeAnnouncements": formData.excludeAnnouncements || false,
      "excludeDigests": formData.excludeDigests || false
    },
    "similarMode": "duplicates",
    "limit": formData.limit,
    "sortType": "sourceInfluence",
    "sortDirectionType": "desc",
    "intervalType": "month",
    "histogramTypes": ["totalDocuments", "riskFactors"]
  }
}

