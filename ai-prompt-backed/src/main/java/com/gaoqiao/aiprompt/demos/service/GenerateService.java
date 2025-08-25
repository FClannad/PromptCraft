package com.gaoqiao.aiprompt.demos.service;

import com.gaoqiao.aiprompt.demos.model.dto.prompt.PromptGenerateRequest;
import org.springframework.stereotype.Service;


public interface GenerateService {
    String GenerateOutputText(PromptGenerateRequest promptGenerateRequest);
}
