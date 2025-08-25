package com.gaoqiao.aiprompt.demos.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.gaoqiao.aiprompt.demos.model.domain.TestCase;
import com.gaoqiao.aiprompt.demos.service.TestCaseService;
import com.gaoqiao.aiprompt.demos.mapper.TestCaseMapper;
import org.springframework.stereotype.Service;

/**
* @author Administrator
* @description 针对表【test_case(测试用例表)】的数据库操作Service实现
* @createDate 2025-08-12 19:28:33
*/
@Service
public class TestCaseServiceImpl extends ServiceImpl<TestCaseMapper, TestCase>
    implements TestCaseService{

}




