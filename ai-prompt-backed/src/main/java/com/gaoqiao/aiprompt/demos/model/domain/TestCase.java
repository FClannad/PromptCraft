package com.gaoqiao.aiprompt.demos.model.domain;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import java.io.Serializable;
import java.util.Date;
import lombok.Data;

/**
 * 测试用例表
 * @TableName test_case
 */
@TableName(value ="test_case")
@Data
public class TestCase implements Serializable {
    /**
     * 
     */
    @TableId(value = "id", type = IdType.AUTO)
    private Integer id;

    /**
     * 关联用户ID
     */
    @TableField(value = "userId")
    private Long userId;

    /**
     * 关联题目ID
     */
    @TableField(value = "questionId")
    private Integer questionId;

    /**
     * 输入示例
     */
    @TableField(value = "inputData")
    private String inputData;

    /**
     * 预期输出
     */
    @TableField(value = "expectedOutput")
    private String expectedOutput;

    /**
     * 删除标志
     */
    @TableField(value = "isDelete")
    private Integer isDelete;

    /**
     * 创建时间
     */
    @TableField(value = "createTime")
    private Date createTime;

    /**
     * 更新时间
     */
    @TableField(value = "updateTime")
    private Date updateTime;

    /**
     * 最后编辑时间
     */
    @TableField(value = "editorTime")
    private Date editorTime;

    @TableField(exist = false)
    private static final long serialVersionUID = 1L;
}