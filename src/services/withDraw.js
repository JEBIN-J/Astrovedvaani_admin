import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listWithDraw(data) {
    return axios.get(this.baseURL + "/ledger/withdraw-request", { params: data });
  }

  
  static updateWithDraw(id, data) {
    return axios.put(`${this.baseURL}/ledger/withdraw-request`, data, {
      params: { id },
    });
  }

 

  
}
