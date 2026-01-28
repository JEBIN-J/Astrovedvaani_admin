import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listLedger(data) {
    return axios.get(this.baseURL + "/ledger/fetch-all", { params: data });
  }


   static getAnalytics(data) {
    return axios.get(this.baseURL + "/ledger/analytics", { params: data });
  }


    static userWallet(data) {
    return axios.post(this.baseURL + "/ledger/wallet/adjust", data);
  }
 
}
