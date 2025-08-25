package com.gaoqiao.aiprompt.demos.model.enums;

import cn.hutool.core.util.ObjUtil;

public enum UserRoleEnum {
    USER("user", "普通用户"),
    ADMIN("admin", "管理员");

    private final String text;
    private final String value;

    UserRoleEnum(String value, String text) {
        this.value = value;
        this.text = text;
    }
    public static String  getUserValue() {
        return "user";
    }
    public static String  getAdminValue() {
        return "admin";
    }
    /**
     * 根据value获取枚举
     * @param value 用户角色
     * @return 用户角色text
     */
    public static UserRoleEnum getEnumByValue(String value){
        if(ObjUtil.isEmpty(value)) {
            return null;
        }
        for(UserRoleEnum anEnum: UserRoleEnum.values()){
            if(anEnum.value.equals(value))
                return anEnum;
        }
        return null;
    }
    //如果枚举类特别多，这里可以使用Map
}
