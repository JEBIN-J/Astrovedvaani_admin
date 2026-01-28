import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listNotifications(data) {
    return axios.get(this.baseURL + "/setting/ki-getAll", { params: data });
  }

  static addNotification(data) {
    return axios.post(this.baseURL + "/setting/ki-add", data);
  }

  static updateNotification(id, data) {
    return axios.put(`${this.baseURL}/setting/ki-update`, data, {
      params: { id },
    });
  }
}
