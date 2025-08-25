package com.gaoqiao.aiprompt.demos.service.impl;

import cn.hutool.core.util.ObjUtil;
import cn.hutool.core.util.StrUtil;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.gaoqiao.aiprompt.demos.model.domain.Question;
import com.gaoqiao.aiprompt.demos.model.dto.question.QuestionQueryRequest;
import com.gaoqiao.aiprompt.demos.service.QuestionService;
import com.gaoqiao.aiprompt.demos.mapper.QuestionMapper;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Date;

/**
* @author Administrator
* @description 针对表【question(题目表)】的数据库操作Service实现
* @createDate 2025-08-12 19:28:27
*/
@Service
public class QuestionServiceImpl extends ServiceImpl<QuestionMapper, Question>
    implements QuestionService{

    @Override
    public QueryWrapper<Question> getQueryWrapper(QuestionQueryRequest questionQueryRequest) {
        QueryWrapper<Question> queryWrapper = new QueryWrapper<>();
        if (questionQueryRequest == null) {
            return queryWrapper;
        }

        Integer id = questionQueryRequest.getId();
        String questionName = questionQueryRequest.getQuestionName();
        String hard = questionQueryRequest.getHard();
        String tags = questionQueryRequest.getTags();
        Integer submitNum = questionQueryRequest.getSubmitNum();
        BigDecimal acRate = questionQueryRequest.getAcRate();
        String description = questionQueryRequest.getDescription();
        String inputDes = questionQueryRequest.getInputDes();
        String outputDes = questionQueryRequest.getOutputDes();
        Integer isDelete = questionQueryRequest.getIsDelete();
        Date createTime = questionQueryRequest.getCreateTime();
        Date updateTime = questionQueryRequest.getUpdateTime();
        String sortField = questionQueryRequest.getSortField();
        String sortOrder = questionQueryRequest.getSortOrder();


        // 基础字段查询
        queryWrapper.eq(ObjUtil.isNotNull(id), "id", id);
        queryWrapper.like(StrUtil.isNotBlank(questionName), "questionName", questionName);
        queryWrapper.eq(StrUtil.isNotBlank(hard), "hard", hard);
        queryWrapper.like(StrUtil.isNotBlank(description), "description", description);
        queryWrapper.like(StrUtil.isNotBlank(inputDes), "inputDes", inputDes);
        queryWrapper.like(StrUtil.isNotBlank(outputDes), "outputDes", outputDes);

        // 标签特殊处理（假设数据库存储逗号分隔格式）
        if (StrUtil.isNotBlank(tags)) {
            String[] tagArray = tags.split(",");
            queryWrapper.and(qw -> {
                for (String tag : tagArray) {
                    qw.like("tags", tag.trim());
                }
            });
        }

        // 数值范围查询
        queryWrapper.ge(ObjUtil.isNotNull(submitNum), "submitNum", submitNum);
        if (acRate != null) {
            BigDecimal lower = acRate.multiply(new BigDecimal("0.9"));
            BigDecimal upper = acRate.multiply(new BigDecimal("1.1"));
            queryWrapper.between(true, "acRate", lower, upper);
        }

        // 时间范围查询
        queryWrapper.ge(ObjUtil.isNotNull(createTime), "createTime", createTime);
        queryWrapper.le(ObjUtil.isNotNull(updateTime), "updateTime", updateTime);

        // 状态过滤
        queryWrapper.eq(ObjUtil.isNotNull(isDelete), "isDelete", isDelete);

        // 排序处理（增加安全校验）
        if (StrUtil.isNotEmpty(sortField)) {
            String safeSortField = sortField.replaceAll("[^a-zA-Z_]", "");
            boolean isAsc = "ascend".equalsIgnoreCase(sortOrder);
            queryWrapper.orderBy(true, isAsc, safeSortField);
        }

        System.out.println(queryWrapper);
        return queryWrapper;
    }
}




