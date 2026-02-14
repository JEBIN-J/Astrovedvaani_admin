import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listSupport(data) {
    return axios.get(this.baseURL + "/reply-ticket/fetch-all", { params: data });
  }

 static updateSupport(id, data) {
    return axios.put(`${this.baseURL}/reply-ticket/reply`, data, {
      params: { id },
    });
  }

static delete(id) {
  return axios.delete(`${this.baseURL}/reply-ticket/delete`, {
    params: { id },
  });
}
}
