package com.gaoqiao.aiprompt.demos.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.gaoqiao.aiprompt.demos.model.domain.User;
import com.gaoqiao.aiprompt.demos.model.dto.user.UserQueryRequest;
import com.gaoqiao.aiprompt.demos.model.vo.user.LoginUserVO;
import com.gaoqiao.aiprompt.demos.model.vo.user.UserVO;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

/**
* @author Administrator
* @description 针对表【user(用户)】的数据库操作Service
* @createDate 2025-07-26 11:56:04
*/
public interface UserService extends IService<User> {
    /**
     * 用户注册
     *
     * @param userAccount   用户账户
     * @param userPassword  用户密码
     * @param checkPassword 校验密码
     * @return 新用户 id
     */
    long userRegister(String userAccount, String userPassword, String checkPassword);

    /**
     * 用户注册（完整版）
     *
     * @param userAccount     用户账户
     * @param userPassword    用户密码
     * @param checkPassword   校验密码
     * @param userName        用户昵称
     * @param email           邮箱
     * @param phone           手机号
     * @param gender          性别
     * @param registerSource  注册来源
     * @return 新用户 id
     */
    long userRegisterFull(String userAccount, String userPassword, String checkPassword,
                         String userName, String email, String phone, Integer gender, String registerSource);
    public String getEncryptPassword(String userPassword);

    /**
     * 用户登录
     *
     * @param userAccount  用户账户
     * @param userPassword 用户密码
     * @param request
     * @return 脱敏后的用户信息
     */
    LoginUserVO userLogin(String userAccount, String userPassword, HttpServletRequest request);

    public LoginUserVO getLoginUserVO(User user);

    /**
     * 获取当前登录用户
     *
     * @param request
     * @return
     */
    User getLoginUser(HttpServletRequest request);

    /**
     * 用户注销
     *
     * @param request
     * @return
     */
    boolean userLogout(HttpServletRequest request);

    /**
     * 获取脱敏用户信息
     * @param user
     * @return
     */
    public UserVO getUserVO(User user);

    /**
     * 获取脱敏用户list
     * @param userList
     * @return
     */
    public List<UserVO> getUserVOList(List<User> userList);

    /**
     * 凭借查询条件
     * @param userQueryRequest
     * @return
     */

    public QueryWrapper<User> getQueryWrapper(UserQueryRequest userQueryRequest);

    /**
     * 是否为管理员
     *
     * @param user
     * @return
     */
    boolean isAdmin(User user);

    /**
     * 更新用户个人信息
     *
     * @param userId 用户ID
     * @param userName 用户昵称
     * @param userAvatar 用户头像
     * @param userProfile 用户简介
     * @param email 邮箱
     * @param phone 手机号
     * @param gender 性别
     * @param birthday 生日
     * @return 是否更新成功
     */
    boolean updateUserProfile(Long userId, String userName, String userAvatar, String userProfile,
                             String email, String phone, Integer gender, java.util.Date birthday);

    /**
     * 修改用户密码
     *
     * @param userId 用户ID
     * @param oldPassword 原密码
     * @param newPassword 新密码
     * @return 是否修改成功
     */
    boolean changePassword(Long userId, String oldPassword, String newPassword);

}
