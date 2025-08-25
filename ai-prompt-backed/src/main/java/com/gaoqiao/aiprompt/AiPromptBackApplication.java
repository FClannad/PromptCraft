package com.gaoqiao.aiprompt;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

@SpringBootApplication
@MapperScan("com.gaoqiao.aiprompt.demos.mapper")
@EnableAspectJAutoProxy(exposeProxy = true)

public class AiPromptBackApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiPromptBackApplication.class, args);
    }

}
