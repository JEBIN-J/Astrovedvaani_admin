import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listUiValidation(data) {
    return axios.get(this.baseURL + "/setting/validation", { params: data });
  }

  static addUiValidation(data) {
    return axios.post(this.baseURL + "/setting/add-validation", data);
  }

  static updateUiValidation(id, data) {
    return axios.put(`${this.baseURL}/setting/update-validation`, data, {
      params: { id },
    });
  }
}
