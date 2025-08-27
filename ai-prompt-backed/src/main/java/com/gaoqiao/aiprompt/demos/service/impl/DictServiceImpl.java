package com.gaoqiao.aiprompt.demos.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.gaoqiao.aiprompt.demos.model.domain.Dict;
import com.gaoqiao.aiprompt.demos.service.DictService;
import com.gaoqiao.aiprompt.demos.mapper.DictMapper;
import org.springframework.stereotype.Service;

/**
* @author Administrator
* @description 针对表【dict(提示词模板表)】的数据库操作Service实现
* @createDate 2025-08-27 16:48:28
*/
@Service
public class DictServiceImpl extends ServiceImpl<DictMapper, Dict>
    implements DictService{

}




