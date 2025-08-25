package com.gaoqiao.aiprompt.demos.model.dto.question;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import lombok.Data;

import java.io.Serializable;
import java.util.List;
@Data
public class QuestionUpdateRequest implements Serializable {
    /**
     *
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Integer id;
    /**
     * 题目名称
     */
    @TableField(value = "questionName")
    private String questionName;

    /**
     * 难度
     */
    @TableField(value = "hard")
    private String hard;

    /**
     * 标签集合(JSON数组)
     */
    @TableField(value = "tags")
    private String tags;


    /**
     * 时间限制(ms)
     */
    @TableField(value = "timeLimit")
    private Integer timeLimit;

    /**
     * 内存限制(kb)
     */
    @TableField(value = "memoryLimit")
    private Integer memoryLimit;

    /**
     * 堆栈限制(kb)
     */
    @TableField(value = "stackLimit")
    private Integer stackLimit;

    /**
     * 题目描述
     */
    @TableField(value = "description")
    private String description;

    /**
     * 输入描述
     */
    @TableField(value = "inputDes")
    private String inputDes;

    /**
     * 输出描述
     */
    @TableField(value = "outputDes")
    private String outputDes;


    /**
     * 输入示例
     */
    @TableField(value = "inputData")
    private List<String> inputData;

    /**
     * 预期输出
     */
    @TableField(value = "expectedOutput")
    private List<String> expectedOutput;


    /**
     * 更新用例的 id List
     */
    private List<Integer> idList;

    @TableField(exist = false)
    private static final long serialVersionUID = 1L;
}
