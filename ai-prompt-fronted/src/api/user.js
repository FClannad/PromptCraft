import MyAxios from "../request.js";

/**
 * 用户注册接口
 * @param {用户注册表单数据} params  {userAccount, password, checkPassword}
 * @returns 
 */
export async function userRegister(params) {
    return await MyAxios.post("/user/register", params)
}

/**
 * 
 * @param {用户登录接口} params  {userAccount, password}
 * @returns 
 */

export async function userLogin(params) {
    return await MyAxios.post("/user/login", params)
}

/**
 * 
 * @returns 用户登出接口
 */
export async function userLogout() {
    return await MyAxios.post("/user/logout")
}