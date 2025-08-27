package com.gaoqiao.aiprompt.demos.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.gaoqiao.aiprompt.demos.anotation.AuthCheck;
import com.gaoqiao.aiprompt.demos.common.BaseResponse;
import com.gaoqiao.aiprompt.demos.common.DeleteRequest;
import com.gaoqiao.aiprompt.demos.common.ResultUtils;
import com.gaoqiao.aiprompt.demos.constant.UserConstant;
import com.gaoqiao.aiprompt.demos.exception.BusinessException;
import com.gaoqiao.aiprompt.demos.exception.ErrorCode;
import com.gaoqiao.aiprompt.demos.exception.ThrowUtils;
import com.gaoqiao.aiprompt.demos.model.domain.Dict;
import com.gaoqiao.aiprompt.demos.model.dto.dict.DictAddRequest;
import com.gaoqiao.aiprompt.demos.model.dto.dict.DictQueryRequest;
import com.gaoqiao.aiprompt.demos.model.dto.dict.DictUpdateRequest;
import com.gaoqiao.aiprompt.demos.service.DictService;
import org.springframework.beans.BeanUtils;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;


@RestController
@RequestMapping("/dict")
public class DictController {


    @Resource
    private DictService dictService;
    /**
     * 创建模板
     */
    @PostMapping("/add")
    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    public BaseResponse<Long> addDict(@RequestBody DictAddRequest dictAddRequest) {

        ThrowUtils.throwIf(dictAddRequest == null, ErrorCode.PARAMS_ERROR);
        Dict dict = new Dict();
        BeanUtils.copyProperties(dictAddRequest, dict);

        boolean result = dictService.save(dict);
        ThrowUtils.throwIf(!result, ErrorCode.OPERATION_ERROR);
        return ResultUtils.success(dict.getId());
    }
    /**
     * 根据 id 获取模板（仅管理员）
     */
    @GetMapping("/get")
    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    public BaseResponse<Dict> getDictById(long id) {
        ThrowUtils.throwIf(id <= 0, ErrorCode.PARAMS_ERROR);
        Dict dict = dictService.getById(id);
        ThrowUtils.throwIf(dict == null, ErrorCode.NOT_FOUND_ERROR);
        return ResultUtils.success(dict);
    }
    /**
     * 删除模板
     */
    @PostMapping("/delete")
    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    public BaseResponse<Boolean> deleteDict(@RequestBody DeleteRequest deleteRequest) {
        if (deleteRequest == null || deleteRequest.getId() <= 0) {
            throw new BusinessException(ErrorCode.PARAMS_ERROR);
        }
        boolean b = dictService.removeById(deleteRequest.getId());
        return ResultUtils.success(b);
    }

    /**
     * 更新模板
     */
    @PostMapping("/update")
    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    public BaseResponse<Boolean> updateDict(@RequestBody DictUpdateRequest dictUpdateRequest) {
        ThrowUtils.throwIf(dictUpdateRequest == null || dictUpdateRequest.getId() == null, ErrorCode.PARAMS_ERROR);
        Dict dict = new Dict();
        BeanUtils.copyProperties(dictUpdateRequest, dict);
        boolean result = dictService.updateById(dict);
        ThrowUtils.throwIf(!result, ErrorCode.OPERATION_ERROR);
        return ResultUtils.success(true);
    }

    /**
     * 分页获取模板列表（仅管理员）
     *
     * @param dictQueryRequest 查询请求参数
     */
    @PostMapping("/list/page/vo")
    @AuthCheck(mustRole = UserConstant.ADMIN_ROLE)
    public BaseResponse<Page<Dict>> listDictByPage(@RequestBody DictQueryRequest dictQueryRequest) {

        ThrowUtils.throwIf(dictQueryRequest == null, ErrorCode.PARAMS_ERROR);
        long current = dictQueryRequest.getCurrent();
        long pageSize = dictQueryRequest.getPageSize();

        System.out.println(current+" "+pageSize);
        Page<Dict> dictPage = dictService.page(new Page<>(current, pageSize),
                dictService.getQueryWrapper(dictQueryRequest));


        return ResultUtils.success(dictPage);
    }


    /**
     * 根据 id 获取模板（仅管理员）
     */
    @GetMapping("/categories")
    public BaseResponse<List<String>> getDictCategories() {

        List<Dict> dictList = dictService.getBaseMapper().selectList(null);
        // 2. 提取分类字段（假设你的实体类字段名为 category）
        List<String> categories = dictList.stream()
                .map(Dict::getCategory)
                .distinct() // 去重
                .collect(Collectors.toList());

        return ResultUtils.success(categories);
    }


}
