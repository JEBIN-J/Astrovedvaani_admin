import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listAstrologer(data) {
    return axios.get(this.baseURL + "/user/fetch", { params: data });
  }

   static addAstrologer(data) {
    return axios.post(this.baseURL + "/user/create", data);
  }

  static completeAstrologerProfile(query, bodyData = {}) {
    return axios.post(this.baseURL + "/user/profile-complete", bodyData, {
      params: query,
    });
  }

  static userBlock(userId) {
    return axios.patch(this.baseURL + "/user/block", null, {
      params: { userId },
    });
  }

  static delete(data) {
    return axios.delete(this.baseURL + "/user/delete", { params: data });
  }

   static addHomeAstrologer(data) {
    return axios.post(this.baseURL + "/astrologer-priority/add", data);
  }

    static updateHomeAstrologer(id, data) {
    return axios.put(`${this.baseURL}/astrologer-priority/update`, data, {
      params: { id },
    });
  }

  static listHomeAstrologer(data) {
    return axios.get(this.baseURL + "/astrologer-priority/fetch-all", { params: data });
  }


   static listAstrologerActivity(data) {
    return axios.get(this.baseURL + "/astrologer-activity", { params: data });
  }

}
