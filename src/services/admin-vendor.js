import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static list(data) {
    return axios.get(this.baseURL + "/user/fetch", { params: data });
  }

   static add(data) {
    return axios.post(this.baseURL + "/user/create", data);
  }

static update(userId, data) {
    return axios.put(`${this.baseURL}/vendor/update`, data, {
      params: { userId },
    });
  }

  //  static toggle(userId) {
  //   return axios.patch(this.baseURL + "/user/toggle", null, {
  //     params: { userId },
  //   });
  // }

 

  static delete(userId) {
    return axios.delete(`${this.baseURL}/user/delete`, {
      params: { userId },
    });
  }
}
