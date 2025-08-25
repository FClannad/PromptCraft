package com.gaoqiao.aiprompt.demos.controller;

import com.gaoqiao.aiprompt.demos.common.BaseResponse;
import com.gaoqiao.aiprompt.demos.common.ResultUtils;
import com.gaoqiao.aiprompt.demos.exception.ErrorCode;
import com.gaoqiao.aiprompt.demos.exception.ThrowUtils;
import com.gaoqiao.aiprompt.demos.model.dto.prompt.PromptGenerateRequest;
import com.gaoqiao.aiprompt.demos.service.GenerateService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;

@RestController
@RequestMapping("/generater")
public class GeneraterController {
    @Resource
    private GenerateService generateService;

    @PostMapping("/prompt")
    public BaseResponse<String> generateOutputText(@RequestBody PromptGenerateRequest promptGenerateRequest) {
        ThrowUtils.throwIf(promptGenerateRequest == null, ErrorCode.PARAMS_ERROR);
        String result = generateService.GenerateOutputText(promptGenerateRequest);
        return ResultUtils.success(result);
    }
}
