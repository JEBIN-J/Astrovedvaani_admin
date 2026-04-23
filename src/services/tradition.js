import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listTradition(data) {
    return axios.get(this.baseURL + "/tradition/fetch-all", { params: data });
  }

  static addTradition(data) {
    return axios.post(this.baseURL + "/tradition/create", data);
  }

  static updateTradition(id, data) {
    return axios.put(`${this.baseURL}/tradition/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/tradition/delete`, {
      params: { id },
    });
  }

  
}
