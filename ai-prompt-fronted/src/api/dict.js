
import MyAxios from "../request.js";
export async function getPromptList(params) {
    return MyAxios.post('/dict/list/page/vo', params)
}

export async function getCategories() {
    return MyAxios.get('/dict/categories')
}
