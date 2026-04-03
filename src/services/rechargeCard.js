import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listCards(data) {
    return axios.get(this.baseURL + "/recharge-card/fetch-all", { params: data });
  }

  static addCard(data) {
    return axios.post(this.baseURL + "/recharge-card/create", data);
  }

  static updateCard(id, data) {
    return axios.put(`${this.baseURL}/recharge-card/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/recharge-card/delete`, {
      params: { id },
    });
  }

  
}
