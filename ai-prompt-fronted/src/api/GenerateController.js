import MyAxios from "../request.js"
export default async function generateOutputText(inputText) {
    return MyAxios.post('/generater/prompt', { inputText })
}