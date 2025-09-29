package com.aiprompt;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.data.redis.RedisAutoConfiguration;
import org.springframework.boot.autoconfigure.session.SessionAutoConfiguration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

@SpringBootApplication(exclude = {RedisAutoConfiguration.class, SessionAutoConfiguration.class}, scanBasePackages = "com.aiprompt")
@MapperScan("com.aiprompt.demos.mapper")
@EnableAspectJAutoProxy(exposeProxy = true)

public class AiPromptBackApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiPromptBackApplication.class, args);
    }

}
