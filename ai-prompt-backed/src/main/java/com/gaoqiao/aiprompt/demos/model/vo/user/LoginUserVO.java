package com.gaoqiao.aiprompt.demos.model.vo.user;

import lombok.Data;

import java.io.Serializable;
import java.util.Date;

/**
 * 登录用户视图对象
 * @author PromptCraft
 */
@Data
public class LoginUserVO implements Serializable {
    /**
     * 用户ID
     */
    private Long id;

    /**
     * 用户账号
     */
    private String userAccount;

    /**
     * 用户昵称
     */
    private String userName;

    /**
     * 用户头像
     */
    private String userAvatar;

    /**
     * 用户简介
     */
    private String userProfile;

    /**
     * 用户角色：user/admin
     */
    private String userRole;

    /**
     * 邮箱
     */
    private String email;

    /**
     * 手机号
     */
    private String phone;

    /**
     * 性别：0-未知，1-男，2-女
     */
    private Integer gender;

    /**
     * 注册来源
     */
    private String registerSource;

    /**
     * 最后登录时间
     */
    private Date lastLoginTime;

    /**
     * 登录次数
     */
    private Integer loginCount;

    /**
     * 账号状态：0-禁用，1-正常
     */
    private Integer status;

    private static final long serialVersionUID = 1L;
}
