import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listZodiacSigns(data) {
    return axios.get(this.baseURL + "/setting/ki-getAll", { params: data });
  }

  static addZodiacSign(data) {
    return axios.post(this.baseURL + "/setting/ki-add", data);
  }

  static updateZodiacSign(id, data) {
    return axios.put(`${this.baseURL}/setting/ki-update`, data, {
      params: { id },
    });
  }
}
