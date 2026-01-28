import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listSession(data) {
    return axios.get(this.baseURL + "/ecom/session/fetch-all", { params: data });
  }

 
}
