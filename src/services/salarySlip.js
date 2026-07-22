import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listSalarySlips(data) {
    return axios.get(this.baseURL + "/user/fetch-salary-slips", {
      params: data,
    });
  }
  
 
}
