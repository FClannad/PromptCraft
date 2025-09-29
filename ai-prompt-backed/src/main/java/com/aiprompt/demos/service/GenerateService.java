package com.aiprompt.demos.service;

import com.aiprompt.demos.model.dto.prompt.PromptGenerateRequest;


public interface GenerateService {
    String GenerateOutputText(PromptGenerateRequest promptGenerateRequest);
}
