import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listUser(data) {
    return axios.get(this.baseURL + "/user/fetch", { params: data });
  }

  static userToggle(userId) {
    return axios.patch(this.baseURL + "/user/toggle", null, {
      params: { userId },
    });
  }

  
  static userBlock(userId) {
    return axios.patch(this.baseURL + "/user/block", null, {
      params: { userId },
    });
  }

  static delete(data) {
    return axios.delete(this.baseURL + "/user/delete", { params: data });
  }
}
