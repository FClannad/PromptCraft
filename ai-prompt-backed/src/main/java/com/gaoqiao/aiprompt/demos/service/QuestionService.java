package com.gaoqiao.aiprompt.demos.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.gaoqiao.aiprompt.demos.model.domain.Question;
import com.baomidou.mybatisplus.extension.service.IService;
import com.gaoqiao.aiprompt.demos.model.dto.question.QuestionQueryRequest;

/**
* @author Administrator
* @description 针对表【question(题目表)】的数据库操作Service
* @createDate 2025-08-12 19:28:27
*/
public interface QuestionService extends IService<Question> {


    QueryWrapper<Question> getQueryWrapper(QuestionQueryRequest questionQueryRequest);
}
