package com.gaoqiao.aiprompt.demos.model.dto.prompt;

import lombok.Data;

import java.io.Serializable;

@Data
public class PromptGenerateRequest implements Serializable {
    private String inputText;
}
