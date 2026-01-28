import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listApplications(data) {
    return axios.get(this.baseURL + "/content/static", { params: data });
  }

  static addApplications(data) {
    return axios.post(this.baseURL + "/content/static", data);
  }
}
