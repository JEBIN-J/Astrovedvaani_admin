import axios from "../utils/axios";

export default class service {
    static baseURL = "admin";

    static listCoupon(data){
        return axios.get(this.baseURL + "/coupon/fetch-all", { params: data });
    }

    static addCoupon(data){
        return axios.post(this.baseURL + "/coupon/add", data);
    }

    static getCouponById(id){
        return axios.get(`${this.baseURL}/coupon/detail`, {
        params: { id },
        });
    }

    static updateCoupon(id, data){
         return axios.put(`${this.baseURL}/coupon/update`, data, {
        params: { id },
        });
    }

    static toggleCoupon(id){
        return axios.patch(`${this.baseURL}/coupon/toggle`, null, {
        params: { id },
        });
    }

    static delete(id){
    // const idArray = Array.isArray(ids) ? ids : [ids];
    return axios.delete(`${this.baseURL}/coupon/delete`, {
        params: { id },
    });
    }

}