import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listFeedbacks(data) {
    return axios.get(this.baseURL + "/feedback/fetch-all-feedback", { params: data });
  }


    static updateFeedback(id, data) {
    return axios.put(`${this.baseURL}/feedback/visibility`, data, {
      params: { id },
    });
  }

   static delete(id) {
    return axios.delete(`${this.baseURL}/feedback/delete`, {
      params: { id },
    });
  }
  
}
