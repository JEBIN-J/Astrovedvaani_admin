import axios from "../utils/axios";

export default class service {
    static baseURL = "admin";

    static listAppVersion(data) {
        return axios.get(this.baseURL + "/app-version/list", { params: data });
    }

    static getAppVersionById(id) {
        return axios.get(`${this.baseURL}/app-version/${id}`);
    }

    static createAppVersion(data) {
        return axios.post(this.baseURL + "/app-version/create", data);
    }

    static updateAppVersion(id, data) {
        return axios.put(`${this.baseURL}/app-version/${id}`, data);
    }

    static toggleAppVersionStatus(id) {
        return axios.put(`${this.baseURL}/app-version/${id}/toggle-status`);
    }

    static deleteAppVersion(id) {
        return axios.delete(`${this.baseURL}/app-version/${id}`);
    }
}