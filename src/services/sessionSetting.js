import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listSessionSetting(data) {
    return axios.get(this.baseURL + "/setting/fetch-session", { params: data });
  }

  static addSessionSetting(data) {
    return axios.post(this.baseURL + "/setting/add-session", data);
  }

  static updateSessionSetting(id, data) {
    return axios.put(`${this.baseURL}/setting/update-session`, data, {
      params: { id },
    });
  }  
}
