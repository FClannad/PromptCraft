package com.gaoqiao.aiprompt;

import cn.hutool.core.io.FileUtil;
import cn.hutool.json.JSONArray;
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class ReadTemplate {
    @Test
    void test() {
        String jonStr = FileUtil.readUtf8String("template.json");

        JSONArray jsonArray = JSONUtil.parseArray(jonStr);

        jsonArray.forEach(item -> {
            JSONObject jsonObject = (JSONObject) item;
            System.out.println(item);
        });
    }
}
