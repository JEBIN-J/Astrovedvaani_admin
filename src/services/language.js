import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listLanguage(data) {
    return axios.get(this.baseURL + "/ls/lan/fetch-all", { params: data });
  }

  static addLanguage(data) {
    return axios.post(this.baseURL + "/ls/lan/add", data);
  }

  static updateLanguage(id, data) {
    return axios.put(`${this.baseURL}/ls/lan/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/ls/lan/delete`, {
      params: { id },
    });
  }

//    static specializationToggle(id) {
//     return axios.patch(this.baseURL + "/ecom/pooja/toggle", null, {
//       params: { id },
//     });
//   }
}
