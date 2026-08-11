import Axios from "axios";

const Request = Axios.create({
    baseURL: "/",
    timeout: 20000,
});

// Request.interceptors.request.use((req) => {
//     return req;
// });

Request.interceptors.response.use(
    (res) => {
        const {code, msg, data} = res.data || {}
        if (code === 10000) {
            return Promise.resolve(data);
        }
        return Promise.reject({code, msg: msg || '接口返回数据异常'});
    },
    (err) => {
        const {code, msg} = (err.response && err.response.data) || {}
        return Promise.reject({code, msg: msg || err.message || '网络请求失败'});
    }
);

export default Request;
