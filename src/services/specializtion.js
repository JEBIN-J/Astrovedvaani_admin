import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listSpecialization(data) {
    return axios.get(this.baseURL + "/ls/spe/fetch-all", { params: data });
  }

  static addSpecialization(data) {
    return axios.post(this.baseURL + "/ls/spe/add", data);
  }

  static updateSpecialization(id, data) {
    return axios.put(`${this.baseURL}/ls/spe/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/ls/spe/delete`, {
      params: { id },
    });
  }

//    static specializationToggle(id) {
//     return axios.patch(this.baseURL + "/ecom/pooja/toggle", null, {
//       params: { id },
//     });
//   }
}
