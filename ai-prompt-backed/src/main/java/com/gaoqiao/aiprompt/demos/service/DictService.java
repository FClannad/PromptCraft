package com.gaoqiao.aiprompt.demos.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.gaoqiao.aiprompt.demos.model.domain.Dict;
import com.gaoqiao.aiprompt.demos.model.dto.dict.DictQueryRequest;

/**
* @author Administrator
* @description 针对表【dict(提示词模板表)】的数据库操作Service
* @createDate 2025-08-27 16:48:28
*/
public interface DictService extends IService<Dict> {

    QueryWrapper<Dict> getQueryWrapper(DictQueryRequest dictQueryRequest);
}
