import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listBanner(data) {
    return axios.get(this.baseURL + "/content/carousel-all", { params: data });
  }

  static addBanner(data) {
    return axios.post(this.baseURL + "/content/carousel", data);
  }

  static updateBanner(id, data) {
    return axios.put(`${this.baseURL}/content/carousel`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/content/carousel`, {
      params: { id },
    });
  }
}
