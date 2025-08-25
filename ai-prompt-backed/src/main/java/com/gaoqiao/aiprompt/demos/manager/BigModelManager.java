package com.gaoqiao.aiprompt.demos.manager;

import cn.hutool.http.HttpRequest;
import cn.hutool.http.HttpResponse;
import cn.hutool.json.JSONArray;
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import com.gaoqiao.aiprompt.demos.exception.ErrorCode;
import com.gaoqiao.aiprompt.demos.exception.ThrowUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class BigModelManager {
    @Value("${api.key}")
    private String apiKey;

    @Value("${api.url}")
    private String apiUrl;

    public String generateResponse(String systemPrompt, String userMessage) {

        ThrowUtils.throwIf(apiKey == null || apiUrl == null, ErrorCode.PARAMS_ERROR, "apiKey or apiUrl is null");
        JSONObject requestBody = buildRequestBody(systemPrompt, userMessage);

        HttpResponse response = sendHttpRequest(requestBody);
        // 解析响应
        return parseResponse(response);
    }

    private JSONObject buildRequestBody(String systemPrompt, String userMessage) {
        JSONObject requestBody = new JSONObject();

        requestBody.put("model", "glm-4.5");
        requestBody.put("stream", false);

        JSONArray messages = new JSONArray();

        // 系统消息
        JSONObject systemMsg = new JSONObject();
        systemMsg.put("role", "system");
        systemMsg.put("content", systemPrompt);
        messages.add(systemMsg);

        // 用户消息
        JSONObject userMsg = new JSONObject();
        userMsg.put("role", "user");
        userMsg.put("content", userMessage);
        messages.add(userMsg);

        requestBody.put("messages", messages);
        return requestBody;
    }

    private HttpResponse sendHttpRequest(JSONObject requestBody) {
        return HttpRequest.post(apiUrl)
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + apiKey)
                .body(requestBody.toString())
                .timeout(30000)
                .execute();
    }

    private String parseResponse(HttpResponse response) {
        if (response.getStatus() != 200) {
            throw new RuntimeException("API请求失败: HTTP " + response.getStatus());
        }

        JSONObject jsonResponse = JSONUtil.parseObj(response.body());
        return jsonResponse.getJSONArray("choices")
                .getJSONObject(0)
                .getJSONObject("message")
                .getStr("content");
    }

}
