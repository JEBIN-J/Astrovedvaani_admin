import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listGift(data) {
    return axios.get(this.baseURL + "/gift/fetch-all", { params: data });
  }

  static addGift(data) {
    return axios.post(this.baseURL + "/gift/add", data);
  }

  static updateGift(id, data) {
    return axios.put(`${this.baseURL}/gift/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/gift/delete`, {
      params: { id },
    });
  }

  
}
