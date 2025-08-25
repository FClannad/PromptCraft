package com.gaoqiao.aiprompt.demos.model.dto.question;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableLogic;
import com.gaoqiao.aiprompt.demos.common.PageRequest;
import lombok.Data;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
@Data
public class QuestionQueryRequest extends PageRequest implements Serializable {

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
     * 总提交次数
     */
    @TableField(value = "submitNum")
    private Integer submitNum;

    /**
     * 通过率
     */
    @TableField(value = "acRate")
    private BigDecimal acRate;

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
     * 通过次数
     */
    @TableField(value = "successNum")
    private Integer successNum;

    /**
     * 失败次数
     */
    @TableField(value = "errorNum")
    private Integer errorNum;

    /**
     * 删除标志
     */
    @TableLogic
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
