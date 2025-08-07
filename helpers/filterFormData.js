/**
 * Fungsi untuk menghilangkan data selain string dan object select seperti file
 */
export function filterFormData(data) {
    const filteredData = { ...data };
    for (const key in filteredData) {
      if (typeof filteredData[key] == "object" && !filteredData[key].length > 0 && !filteredData[key]['value']) delete filteredData[key];
    }
    return filteredData;
  }
  