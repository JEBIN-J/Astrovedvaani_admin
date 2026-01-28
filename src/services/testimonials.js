import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listTestimonial(data) {
    return axios.get(this.baseURL + "/testimonial/fetch-all", { params: data });
  }

  static addTestimonial(data) {
    return axios.post(this.baseURL + "/testimonial/add", data);
  }

  static updateTestimonial(id, data) {
    return axios.put(`${this.baseURL}/testimonial/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/testimonial/delete`, {
      params: { id },
    });
  }

   
}
