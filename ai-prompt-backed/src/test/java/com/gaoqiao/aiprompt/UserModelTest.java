package com.gaoqiao.aiprompt;
import java.util.Date;

import com.gaoqiao.aiprompt.demos.model.domain.User;
import com.gaoqiao.aiprompt.demos.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import javax.annotation.Resource;

@SpringBootTest
public class UserModelTest {
    @Resource
    private UserService userService;
    @Test
    public void testAddUser() {
        User testUser = new User();
        testUser.setId(0L);
        testUser.setUserAccount("gaoqiao");
        testUser.setUserPassword("11111111");
        testUser.setUserName("高桥凉介");
        testUser.setUserAvatar("高桥凉介.png");
        testUser.setUserProfile("我是JavaScript高手");
        testUser.setUserRole("admin");
        testUser.setEditTime(new Date());
        testUser.setCreateTime(new Date());
        testUser.setUpdateTime(new Date());
        testUser.setIsDelete(0);

        userService.save(testUser);

    }
}
