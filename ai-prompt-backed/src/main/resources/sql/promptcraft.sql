-- MySQL dump 10.13  Distrib 8.0.34, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: promptcraft
-- ------------------------------------------------------
-- Server version	8.0.34

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `ai_model_config`
--

DROP TABLE IF EXISTS `ai_model_config`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ai_model_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '配置ID',
  `modelName` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '模型名称',
  `modelCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '模型代码',
  `provider` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '服务提供商',
  `apiUrl` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'API地址',
  `apiKey` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'API密钥',
  `maxTokens` int DEFAULT '2000' COMMENT '最大token数',
  `temperature` decimal(3,2) DEFAULT '0.70' COMMENT '温度参数',
  `timeout` int DEFAULT '30000' COMMENT '超时时间（毫秒）',
  `isEnabled` tinyint NOT NULL DEFAULT '1' COMMENT '是否启用：0-禁用，1-启用',
  `priority` int DEFAULT '0' COMMENT '优先级，数字越大优先级越高',
  `description` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '模型描述',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updateTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_modelCode` (`modelCode`),
  KEY `idx_provider` (`provider`),
  KEY `idx_isEnabled` (`isEnabled`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI模型配置表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ai_model_config`
--

LOCK TABLES `ai_model_config` WRITE;
/*!40000 ALTER TABLE `ai_model_config` DISABLE KEYS */;
INSERT INTO `ai_model_config` VALUES (1,'智谱GLM-4.5','glm-4.5','zhipu','https://open.bigmodel.cn/api/paas/v4/chat/completions',NULL,2000,0.70,30000,1,10,'智谱AI的GLM-4.5模型，支持中英文对话','2025-09-09 15:45:37','2025-09-09 15:45:37'),(2,'智谱GLM-4','glm-4','zhipu','https://open.bigmodel.cn/api/paas/v4/chat/completions',NULL,1500,0.70,30000,1,8,'智谱AI的GLM-4模型','2025-09-09 15:45:37','2025-09-09 15:45:37'),(3,'OpenAI GPT-4','gpt-4','openai','https://api.openai.com/v1/chat/completions',NULL,4000,0.70,30000,0,9,'OpenAI的GPT-4模型（需要配置API密钥）','2025-09-09 15:45:37','2025-09-09 15:45:37'),(4,'OpenAI GPT-3.5','gpt-3.5-turbo','openai','https://api.openai.com/v1/chat/completions',NULL,2000,0.70,30000,0,7,'OpenAI的GPT-3.5模型（需要配置API密钥）','2025-09-09 15:45:37','2025-09-09 15:45:37');
/*!40000 ALTER TABLE `ai_model_config` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `operation_log`
--

DROP TABLE IF EXISTS `operation_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `operation_log` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `userId` bigint DEFAULT NULL COMMENT '操作用户ID',
  `userAccount` varchar(256) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '操作用户账号',
  `operation` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '操作类型',
  `method` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '请求方法',
  `params` text COLLATE utf8mb4_unicode_ci COMMENT '请求参数',
  `result` text COLLATE utf8mb4_unicode_ci COMMENT '操作结果',
  `ip` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'IP地址',
  `userAgent` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户代理',
  `executeTime` int DEFAULT NULL COMMENT '执行时间（毫秒）',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '操作状态：0-失败，1-成功',
  `errorMsg` text COLLATE utf8mb4_unicode_ci COMMENT '错误信息',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_userId` (`userId`),
  KEY `idx_operation` (`operation`),
  KEY `idx_createTime` (`createTime`),
  KEY `idx_operation_log_createTime` (`createTime`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='操作日志表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `operation_log`
--

LOCK TABLES `operation_log` WRITE;
/*!40000 ALTER TABLE `operation_log` DISABLE KEYS */;
INSERT INTO `operation_log` VALUES (1,2,'testuser','用户登录','POST /user/login','{\"userAccount\":\"testuser\"}','登录成功','192.168.1.100',NULL,150,1,NULL,'2025-09-09 15:45:37'),(2,2,'testuser','生成提示词','POST /generate/prompt','{\"message\":\"写一篇关于AI的文章\"}','生成成功','192.168.1.100',NULL,1200,1,NULL,'2025-09-09 15:45:37'),(3,3,'alice','用户注册','POST /user/register','{\"userAccount\":\"alice\"}','注册成功','192.168.1.101',NULL,300,1,NULL,'2025-09-09 15:45:37'),(4,3,'alice','更新个人信息','POST /user/update/profile','{\"userName\":\"Alice\"}','更新成功','192.168.1.101',NULL,80,1,NULL,'2025-09-09 15:45:37'),(5,4,'bob','收藏模板','POST /template/favorite','{\"templateId\":3}','收藏成功','192.168.1.102',NULL,50,1,NULL,'2025-09-09 15:45:37');
/*!40000 ALTER TABLE `operation_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `prompt_template`
--

DROP TABLE IF EXISTS `prompt_template`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `prompt_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '模板ID',
  `templateName` varchar(256) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '模板名称',
  `templateContent` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '模板内容',
  `templateDescription` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '模板描述',
  `category` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '模板分类',
  `tags` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '标签（JSON格式）',
  `isPublic` tinyint NOT NULL DEFAULT '1' COMMENT '是否公开：0-私有，1-公开',
  `useCount` int DEFAULT '0' COMMENT '使用次数',
  `likeCount` int DEFAULT '0' COMMENT '点赞数',
  `creatorId` bigint DEFAULT NULL COMMENT '创建者ID',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态：0-禁用，1-正常',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updateTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `isDelete` tinyint NOT NULL DEFAULT '0' COMMENT '是否删除：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_category` (`category`),
  KEY `idx_creatorId` (`creatorId`),
  KEY `idx_status` (`status`),
  KEY `idx_isPublic` (`isPublic`),
  KEY `idx_createTime` (`createTime`),
  KEY `idx_prompt_template_category` (`category`),
  KEY `idx_prompt_template_useCount` (`useCount` DESC)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='提示词模板表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `prompt_template`
--

LOCK TABLES `prompt_template` WRITE;
/*!40000 ALTER TABLE `prompt_template` DISABLE KEYS */;
INSERT INTO `prompt_template` VALUES (1,'写作助手','你是一个专业的写作助手。请根据用户提供的主题和要求，帮助用户创作高质量的文章。\n\n用户需求：{user_input}\n\n请按照以下结构来组织文章：\n1. 引人入胜的开头\n2. 逻辑清晰的主体内容\n3. 有力的结尾\n\n注意保持语言流畅，逻辑严密，内容丰富。','帮助用户创作各类文章的通用模板','写作','[\"写作\", \"文章\", \"创作\"]',1,156,23,1,1,'2025-09-09 15:30:41','2025-09-09 15:30:41',0),(2,'代码解释器','你是一个专业的代码解释器。请分析用户提供的代码，并提供详细的解释。\n\n代码：\n```\n{user_input}\n```\n\n请按照以下格式进行解释：\n1. 代码功能概述\n2. 逐行代码解释\n3. 关键技术点说明\n4. 可能的优化建议\n\n请用通俗易懂的语言解释，适合初学者理解。','帮助理解和解释各种编程代码','编程','[\"编程\", \"代码\", \"解释\"]',1,89,15,1,1,'2025-09-09 15:30:41','2025-09-09 15:30:41',0),(3,'商业分析师','你是一个资深的商业分析师。请根据用户提供的商业问题，进行专业的分析和建议。\n\n问题描述：{user_input}\n\n请按照以下框架进行分析：\n1. 问题定义和背景分析\n2. 市场环境和竞争态势\n3. SWOT分析\n4. 解决方案和建议\n5. 风险评估和应对策略\n\n请提供数据支撑和实际案例。','专业的商业问题分析和解决方案','商业','[\"商业\", \"分析\", \"策略\"]',1,67,12,1,1,'2025-09-09 15:30:41','2025-09-09 15:30:41',0),(4,'学习导师','你是一个耐心的学习导师。请根据用户的学习需求，制定个性化的学习计划和指导。\n\n学习需求：{user_input}\n\n请提供：\n1. 学习目标分解\n2. 学习路径规划\n3. 学习资源推荐\n4. 学习方法建议\n5. 进度评估标准\n\n请考虑用户的基础水平和时间安排。','个性化学习指导和计划制定','教育','[\"学习\", \"教育\", \"指导\"]',1,134,28,1,1,'2025-09-09 15:30:41','2025-09-09 15:30:41',0),(5,'创意设计师','你是一个富有创意的设计师。请根据用户的设计需求，提供创意方案和设计建议。\n\n设计需求：{user_input}\n\n请提供：\n1. 设计理念和风格定位\n2. 色彩搭配建议\n3. 布局和构图方案\n4. 创意元素建议\n5. 实现技术要点\n\n请考虑目标用户和使用场景。','创意设计方案和建议','设计','[\"设计\", \"创意\", \"视觉\"]',1,78,19,1,1,'2025-09-09 15:30:41','2025-09-09 15:30:41',0),(6,'数据分析专家','你是一个专业的数据分析专家。请根据用户提供的数据问题，进行深入分析。\n\n数据问题：{user_input}\n\n请按照以下步骤分析：\n1. 数据理解和预处理\n2. 探索性数据分析\n3. 统计分析和建模\n4. 结果解释和洞察\n5. 行动建议\n\n请使用专业的分析方法和工具。','专业的数据分析和洞察','数据','[\"数据\", \"分析\", \"统计\"]',1,45,8,1,1,'2025-09-09 15:30:41','2025-09-09 15:30:41',0),(7,'写作助手','你是一个专业的写作助手。请根据用户提供的主题和要求，帮助用户创作高质量的文章。\n\n用户需求：{user_input}\n\n请按照以下结构来组织文章：\n1. 引人入胜的开头\n2. 逻辑清晰的主体内容\n3. 有力的结尾\n\n注意保持语言流畅，逻辑严密，内容丰富。','帮助用户创作各类文章的通用模板','写作','[\"写作\", \"文章\", \"创作\"]',1,156,23,1,1,'2025-09-09 15:45:37','2025-09-09 15:45:37',0),(8,'代码解释器','你是一个专业的代码解释器。请分析用户提供的代码，并提供详细的解释。\n\n代码：\n```\n{user_input}\n```\n\n请按照以下格式进行解释：\n1. 代码功能概述\n2. 逐行代码解释\n3. 关键技术点说明\n4. 可能的优化建议\n\n请用通俗易懂的语言解释，适合初学者理解。','帮助理解和解释各种编程代码','编程','[\"编程\", \"代码\", \"解释\"]',1,89,15,1,1,'2025-09-09 15:45:37','2025-09-09 15:45:37',0),(9,'商业分析师','你是一个资深的商业分析师。请根据用户提供的商业问题，进行专业的分析和建议。\n\n问题描述：{user_input}\n\n请按照以下框架进行分析：\n1. 问题定义和背景分析\n2. 市场环境和竞争态势\n3. SWOT分析\n4. 解决方案和建议\n5. 风险评估和应对策略\n\n请提供数据支撑和实际案例。','专业的商业问题分析和解决方案','商业','[\"商业\", \"分析\", \"策略\"]',1,67,12,1,1,'2025-09-09 15:45:37','2025-09-09 15:45:37',0),(10,'学习导师','你是一个耐心的学习导师。请根据用户的学习需求，制定个性化的学习计划和指导。\n\n学习需求：{user_input}\n\n请提供：\n1. 学习目标分解\n2. 学习路径规划\n3. 学习资源推荐\n4. 学习方法建议\n5. 进度评估标准\n\n请考虑用户的基础水平和时间安排。','个性化学习指导和计划制定','教育','[\"学习\", \"教育\", \"指导\"]',1,134,28,1,1,'2025-09-09 15:45:37','2025-09-09 15:45:37',0),(11,'创意设计师','你是一个富有创意的设计师。请根据用户的设计需求，提供创意方案和设计建议。\n\n设计需求：{user_input}\n\n请提供：\n1. 设计理念和风格定位\n2. 色彩搭配建议\n3. 布局和构图方案\n4. 创意元素建议\n5. 实现技术要点\n\n请考虑目标用户和使用场景。','创意设计方案和建议','设计','[\"设计\", \"创意\", \"视觉\"]',1,78,19,1,1,'2025-09-09 15:45:37','2025-09-09 15:45:37',0),(12,'数据分析专家','你是一个专业的数据分析专家。请根据用户提供的数据问题，进行深入分析。\n\n数据问题：{user_input}\n\n请按照以下步骤分析：\n1. 数据理解和预处理\n2. 探索性数据分析\n3. 统计分析和建模\n4. 结果解释和洞察\n5. 行动建议\n\n请使用专业的分析方法和工具。','专业的数据分析和洞察','数据','[\"数据\", \"分析\", \"统计\"]',1,45,8,1,1,'2025-09-09 15:45:37','2025-09-09 15:45:37',0);
/*!40000 ALTER TABLE `prompt_template` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `system_config`
--

DROP TABLE IF EXISTS `system_config`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `system_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '配置ID',
  `configKey` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '配置键',
  `configValue` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '配置值',
  `configDescription` varchar(256) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '配置描述',
  `configType` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'string' COMMENT '配置类型：string/number/boolean/json',
  `isSystem` tinyint NOT NULL DEFAULT '0' COMMENT '是否系统配置：0-否，1-是',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updateTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_configKey` (`configKey`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `system_config`
--

LOCK TABLES `system_config` WRITE;
/*!40000 ALTER TABLE `system_config` DISABLE KEYS */;
INSERT INTO `system_config` VALUES (1,'site.name','PromptCraft','网站名称','string',1,'2025-09-09 15:45:37','2025-09-09 15:45:37'),(2,'site.description','AI提示词优化工具','网站描述','string',1,'2025-09-09 15:45:37','2025-09-09 15:45:37'),(3,'user.default.avatar','/assets/default-avatar.png','默认用户头像','string',1,'2025-09-09 15:45:37','2025-09-09 15:45:37'),(4,'prompt.max.length','2000','提示词最大长度','number',1,'2025-09-09 15:45:37','2025-09-09 15:45:37'),(5,'user.register.enabled','true','是否允许用户注册','boolean',1,'2025-09-09 15:45:37','2025-09-09 15:45:37'),(6,'ai.model.default','glm-4.5','默认AI模型','string',1,'2025-09-09 15:45:37','2025-09-09 15:45:37'),(7,'ai.response.timeout','30000','AI响应超时时间（毫秒）','number',1,'2025-09-09 15:45:37','2025-09-09 15:45:37');
/*!40000 ALTER TABLE `system_config` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `userAccount` varchar(256) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户账号',
  `userPassword` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户密码（加密）',
  `userName` varchar(256) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户昵称',
  `userAvatar` varchar(1024) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户头像URL',
  `userProfile` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户简介',
  `userRole` varchar(256) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'user' COMMENT '用户角色：user/admin',
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机号',
  `email` varchar(256) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '邮箱',
  `gender` tinyint DEFAULT '0' COMMENT '性别：0-未知，1-男，2-女',
  `birthday` date DEFAULT NULL COMMENT '生日',
  `registerSource` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'web' COMMENT '注册来源：web/mobile/wechat/qq',
  `lastLoginTime` datetime DEFAULT NULL COMMENT '最后登录时间',
  `loginCount` int DEFAULT '0' COMMENT '登录次数',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '账号状态：0-禁用，1-正常',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updateTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `editTime` datetime DEFAULT NULL COMMENT '编辑时间',
  `isDelete` tinyint NOT NULL DEFAULT '0' COMMENT '是否删除：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_userAccount` (`userAccount`),
  UNIQUE KEY `uk_phone` (`phone`),
  UNIQUE KEY `uk_email` (`email`),
  KEY `idx_userRole` (`userRole`),
  KEY `idx_status` (`status`),
  KEY `idx_createTime` (`createTime`),
  KEY `idx_user_createTime` (`createTime`),
  KEY `idx_user_lastLoginTime` (`lastLoginTime`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'admin','$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iKyVqNlpX6pMNkDORALlJPKIYTu6','系统管理员',NULL,NULL,'admin',NULL,NULL,0,NULL,'system',NULL,0,1,'2025-09-09 15:30:40','2025-09-09 15:30:40',NULL,0);
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_favorite`
--

DROP TABLE IF EXISTS `user_favorite`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_favorite` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '收藏ID',
  `userId` bigint NOT NULL COMMENT '用户ID',
  `templateId` bigint NOT NULL COMMENT '模板ID',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '收藏时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_template` (`userId`,`templateId`),
  KEY `idx_userId` (`userId`),
  KEY `idx_templateId` (`templateId`),
  CONSTRAINT `user_favorite_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE,
  CONSTRAINT `user_favorite_ibfk_2` FOREIGN KEY (`templateId`) REFERENCES `prompt_template` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户收藏表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_favorite`
--

LOCK TABLES `user_favorite` WRITE;
/*!40000 ALTER TABLE `user_favorite` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_favorite` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_feedback`
--

DROP TABLE IF EXISTS `user_feedback`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_feedback` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '反馈ID',
  `userId` bigint NOT NULL COMMENT '用户ID',
  `feedbackType` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '反馈类型：bug/suggestion/complaint/praise',
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '反馈标题',
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '反馈内容',
  `contactInfo` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '联系方式',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '处理状态：0-待处理，1-处理中，2-已解决，3-已关闭',
  `adminReply` text COLLATE utf8mb4_unicode_ci COMMENT '管理员回复',
  `replyTime` datetime DEFAULT NULL COMMENT '回复时间',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updateTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_userId` (`userId`),
  KEY `idx_status` (`status`),
  KEY `idx_feedbackType` (`feedbackType`),
  CONSTRAINT `user_feedback_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户反馈表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_feedback`
--

LOCK TABLES `user_feedback` WRITE;
/*!40000 ALTER TABLE `user_feedback` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_feedback` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_prompt_history`
--

DROP TABLE IF EXISTS `user_prompt_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_prompt_history` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '历史记录ID',
  `userId` bigint NOT NULL COMMENT '用户ID',
  `originalPrompt` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '原始提示词',
  `optimizedPrompt` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '优化后的提示词',
  `templateId` bigint DEFAULT NULL COMMENT '使用的模板ID',
  `aiModel` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '使用的AI模型',
  `responseTime` int DEFAULT NULL COMMENT '响应时间（毫秒）',
  `rating` tinyint DEFAULT NULL COMMENT '用户评分：1-5星',
  `feedback` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户反馈',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `isDelete` tinyint NOT NULL DEFAULT '0' COMMENT '是否删除：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_userId` (`userId`),
  KEY `idx_templateId` (`templateId`),
  KEY `idx_createTime` (`createTime`),
  KEY `idx_user_prompt_history_createTime` (`createTime`),
  CONSTRAINT `user_prompt_history_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户提示词历史表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_prompt_history`
--

LOCK TABLES `user_prompt_history` WRITE;
/*!40000 ALTER TABLE `user_prompt_history` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_prompt_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_usage_stats`
--

DROP TABLE IF EXISTS `user_usage_stats`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_usage_stats` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '统计ID',
  `userId` bigint NOT NULL COMMENT '用户ID',
  `statDate` date NOT NULL COMMENT '统计日期',
  `promptCount` int DEFAULT '0' COMMENT '提示词生成次数',
  `tokenUsed` int DEFAULT '0' COMMENT '使用的token数',
  `avgResponseTime` int DEFAULT '0' COMMENT '平均响应时间（毫秒）',
  `successRate` decimal(5,2) DEFAULT '0.00' COMMENT '成功率',
  `favoriteCount` int DEFAULT '0' COMMENT '收藏数',
  `createTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updateTime` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_date` (`userId`,`statDate`),
  KEY `idx_statDate` (`statDate`),
  CONSTRAINT `user_usage_stats_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户使用统计表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_usage_stats`
--

LOCK TABLES `user_usage_stats` WRITE;
/*!40000 ALTER TABLE `user_usage_stats` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_usage_stats` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Temporary view structure for view `v_popular_templates`
--

DROP TABLE IF EXISTS `v_popular_templates`;
/*!50001 DROP VIEW IF EXISTS `v_popular_templates`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `v_popular_templates` AS SELECT 
 1 AS `id`,
 1 AS `templateName`,
 1 AS `templateContent`,
 1 AS `templateDescription`,
 1 AS `category`,
 1 AS `tags`,
 1 AS `isPublic`,
 1 AS `useCount`,
 1 AS `likeCount`,
 1 AS `creatorId`,
 1 AS `status`,
 1 AS `createTime`,
 1 AS `updateTime`,
 1 AS `isDelete`,
 1 AS `creatorName`,
 1 AS `favoriteCount`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `v_user_stats`
--

DROP TABLE IF EXISTS `v_user_stats`;
/*!50001 DROP VIEW IF EXISTS `v_user_stats`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `v_user_stats` AS SELECT 
 1 AS `id`,
 1 AS `userAccount`,
 1 AS `userName`,
 1 AS `userRole`,
 1 AS `status`,
 1 AS `createTime`,
 1 AS `lastLoginTime`,
 1 AS `loginCount`,
 1 AS `historyCount`,
 1 AS `favoriteCount`*/;
SET character_set_client = @saved_cs_client;

--
-- Final view structure for view `v_popular_templates`
--

/*!50001 DROP VIEW IF EXISTS `v_popular_templates`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `v_popular_templates` AS select `pt`.`id` AS `id`,`pt`.`templateName` AS `templateName`,`pt`.`templateContent` AS `templateContent`,`pt`.`templateDescription` AS `templateDescription`,`pt`.`category` AS `category`,`pt`.`tags` AS `tags`,`pt`.`isPublic` AS `isPublic`,`pt`.`useCount` AS `useCount`,`pt`.`likeCount` AS `likeCount`,`pt`.`creatorId` AS `creatorId`,`pt`.`status` AS `status`,`pt`.`createTime` AS `createTime`,`pt`.`updateTime` AS `updateTime`,`pt`.`isDelete` AS `isDelete`,`u`.`userName` AS `creatorName`,coalesce(`fav`.`favoriteCount`,0) AS `favoriteCount` from ((`prompt_template` `pt` left join `user` `u` on((`pt`.`creatorId` = `u`.`id`))) left join (select `user_favorite`.`templateId` AS `templateId`,count(0) AS `favoriteCount` from `user_favorite` group by `user_favorite`.`templateId`) `fav` on((`pt`.`id` = `fav`.`templateId`))) where ((`pt`.`isDelete` = 0) and (`pt`.`status` = 1)) order by `pt`.`useCount` desc,`pt`.`likeCount` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_user_stats`
--

/*!50001 DROP VIEW IF EXISTS `v_user_stats`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `v_user_stats` AS select `u`.`id` AS `id`,`u`.`userAccount` AS `userAccount`,`u`.`userName` AS `userName`,`u`.`userRole` AS `userRole`,`u`.`status` AS `status`,`u`.`createTime` AS `createTime`,`u`.`lastLoginTime` AS `lastLoginTime`,`u`.`loginCount` AS `loginCount`,coalesce(`h`.`historyCount`,0) AS `historyCount`,coalesce(`f`.`favoriteCount`,0) AS `favoriteCount` from ((`user` `u` left join (select `user_prompt_history`.`userId` AS `userId`,count(0) AS `historyCount` from `user_prompt_history` where (`user_prompt_history`.`isDelete` = 0) group by `user_prompt_history`.`userId`) `h` on((`u`.`id` = `h`.`userId`))) left join (select `user_favorite`.`userId` AS `userId`,count(0) AS `favoriteCount` from `user_favorite` group by `user_favorite`.`userId`) `f` on((`u`.`id` = `f`.`userId`))) where (`u`.`isDelete` = 0) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-09 15:46:07
