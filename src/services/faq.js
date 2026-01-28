import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listFaq(data) {
    return axios.get(this.baseURL + "/faq/fetch-all", { params: data });
  }

  static addFaq(data) {
    return axios.post(this.baseURL + "/faq/add", data);
  }

  static updateFaq(id, data) {
    return axios.put(`${this.baseURL}/faq/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/faq/delete`, {
      params: { id },
    });
  }

   
}
