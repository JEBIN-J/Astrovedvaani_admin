import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listPooja(data) {
    return axios.get(this.baseURL + "/ecom/pooja/fetch-all", { params: data });
  }

  static addPooja(data) {
    return axios.post(this.baseURL + "/ecom/pooja/add", data);
  }

  static updatePooja(id, data) {
    return axios.put(`${this.baseURL}/ecom/pooja/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/ecom/pooja/delete-by-id`, {
      params: { id },
    });
  }

   static poojaToggle(id) {
    return axios.patch(this.baseURL + "/ecom/pooja/toggle", null, {
      params: { id },
    });
  }
}
