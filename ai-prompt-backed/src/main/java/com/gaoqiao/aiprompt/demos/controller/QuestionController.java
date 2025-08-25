package com.gaoqiao.aiprompt.demos.controller;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.gaoqiao.aiprompt.demos.anotation.AuthCheck;
import com.gaoqiao.aiprompt.demos.common.BaseResponse;
import com.gaoqiao.aiprompt.demos.common.DeleteRequest;
import com.gaoqiao.aiprompt.demos.common.ResultUtils;
import com.gaoqiao.aiprompt.demos.constant.UserConstant;
import com.gaoqiao.aiprompt.demos.exception.ErrorCode;
import com.gaoqiao.aiprompt.demos.exception.ThrowUtils;
import com.gaoqiao.aiprompt.demos.model.domain.Question;
import com.gaoqiao.aiprompt.demos.model.domain.TestCase;
import com.gaoqiao.aiprompt.demos.model.domain.User;
import com.gaoqiao.aiprompt.demos.model.dto.question.QuestionAddRequest;
import com.gaoqiao.aiprompt.demos.model.dto.question.QuestionQueryRequest;
import com.gaoqiao.aiprompt.demos.model.dto.question.QuestionUpdateRequest;
import com.gaoqiao.aiprompt.demos.service.QuestionService;
import com.gaoqiao.aiprompt.demos.service.TestCaseService;
import com.gaoqiao.aiprompt.demos.service.UserService;
import org.springframework.beans.BeanUtils;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import javax.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/question")
public class QuestionController {
    @Resource
    private QuestionService questionService;
    @Resource
    private TestCaseService testCaseService;
    @Resource
    private UserService userService;
    /**
     * 新增题目
     *
     * @param questionAddRequest 新增题目请求体
     * @return 新增题目的id
     */
    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    @PostMapping("/add")
    public BaseResponse<Integer> addQuestion(@RequestBody QuestionAddRequest questionAddRequest, HttpServletRequest httpServletRequest) {
        //判断请求参数
        ThrowUtils.throwIf(questionAddRequest == null, ErrorCode.PARAMS_ERROR);
        //获取创建人用户id
        User loginUser  = userService.getLoginUser(httpServletRequest);
        ThrowUtils.throwIf(loginUser == null, ErrorCode.NOT_LOGIN_ERROR);
        questionAddRequest.setUserId(loginUser.getId());

        //构造question表数据
        Question question = new Question();
        BeanUtils.copyProperties(questionAddRequest, question);

        //构造testCase中的数据
        List<String> inputData = questionAddRequest.getInputData();
        List<String> outputData = questionAddRequest.getExpectedOutput();


        //保存题目基本信息
        boolean result = questionService.save(question);
        ThrowUtils.throwIf(!result, ErrorCode.OPERATION_ERROR);


        //如果有题目的输入输出用例构造保存
        if (inputData != null && outputData != null && inputData.size() == outputData.size()) {
            for (int i = 0; i < inputData.size(); i++) {
                //取出测试输入输出用例
                TestCase testCase = new TestCase();
                testCase.setUserId(loginUser.getId());
                testCase.setQuestionId(question.getId());
                testCase.setInputData(inputData.get(i));
                testCase.setExpectedOutput(outputData.get(i));
                //保存输入输出用例
                boolean saveTestCaseResult = testCaseService.save(testCase);
                ThrowUtils.throwIf(!saveTestCaseResult, ErrorCode.OPERATION_ERROR);
            }
        }


        return ResultUtils.success(question.getId());
    }

    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    @PostMapping("/delete")
    public BaseResponse<Boolean> delQuestion(@RequestBody DeleteRequest deleteRequest) {
        ThrowUtils.throwIf(deleteRequest == null || deleteRequest.getId() < 1, ErrorCode.PARAMS_ERROR);

        boolean result = questionService.removeById(deleteRequest.getId());
        ThrowUtils.throwIf(!result, ErrorCode.OPERATION_ERROR);
        return ResultUtils.success(result);
    }


    /**
     * 修改题目
     */
    @PostMapping("/update")
    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    public BaseResponse<Boolean> updateQuestion(@RequestBody QuestionUpdateRequest questionUpdateRequest) {
        System.out.println(questionUpdateRequest);
        ThrowUtils.throwIf(questionUpdateRequest == null || questionUpdateRequest.getId() == null, ErrorCode.PARAMS_ERROR);
        Question question = new Question();
        BeanUtils.copyProperties(questionUpdateRequest, question);
        //更新原数据
        boolean result = questionService.updateById(question);
        ThrowUtils.throwIf(!result, ErrorCode.OPERATION_ERROR);

        //更新测试用例
        List<String> inputData = questionUpdateRequest.getInputData();
        List<String> expectedOutput = questionUpdateRequest.getExpectedOutput();
        List<Integer> idList = questionUpdateRequest.getIdList();

        //如果有题目的输入输出用例构造保存
        if (inputData != null && expectedOutput != null && idList != null && inputData.size() == expectedOutput.size() &&
                idList.size() == inputData.size()) {
            //更新测试用例
            for (int i = 0; i < inputData.size(); i++) {
                TestCase testCase = new TestCase();
                testCase.setId(idList.get(i));
                testCase.setQuestionId(questionUpdateRequest.getId());
                testCase.setInputData(inputData.get(i));
                testCase.setExpectedOutput(expectedOutput.get(i));
                boolean saveResult = testCaseService.updateById(testCase);
                ThrowUtils.throwIf(!saveResult, ErrorCode.OPERATION_ERROR);
            }
        }


        return ResultUtils.success(true);
    }

    /**
     * 分页获取题目列表
     *
     * @param questionQueryRequest 获取题目列表查询条件
     * @return 分页题目列表
     */
    @PostMapping("/listByPage")
    public BaseResponse<Page<Question>> listUserVOByPage(@RequestBody QuestionQueryRequest questionQueryRequest) {
        ThrowUtils.throwIf(questionQueryRequest == null, ErrorCode.PARAMS_ERROR);

        // 1. 执行原始查询
        Page<Question> questionPage = questionService.page(
                new Page<>(questionQueryRequest.getCurrent(), questionQueryRequest.getPageSize()),
                questionService.getQueryWrapper(questionQueryRequest)
        );

        return ResultUtils.success(questionPage);
    }
}
