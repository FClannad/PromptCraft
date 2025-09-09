# PromptCraft - AI提示词优化工具

> 一个基于Spring Boot + React的智能提示词优化平台，帮助用户生成高质量的AI提示词

## 简介
PromptCraft 是一个为 AI 爱好者打造的提示词优化工具，帮助用户快速创建高质量的 AI 交互提示词。该工具运用先进提示词工程技术，将用户的想法转化为强大的提示词，每次都能获得更好的 AI 回答效果。

## 功能特性
- **提示词生成**：将用户的原始任务描述转化为专业的提示词
- **模板库**：提供多种场景的提示词模板，包括代码编程、内容创作、翻译相关等
- **用户管理**：支持用户注册、登录和个人信息管理
- **模板管理**：允许管理员添加、编辑和删除提示词模板
- **多语言支持**：支持中英文语言切换
- **深色模式**：提供深色主题切换功能

## 技术栈
### 前端
- React
- 无特定 UI 库（采用自定义极简风格）
- 状态管理：未明确提及，推测使用 React 内置状态管理

### 后端
- SpringBoot
- Java（版本未明确提及）
- 数据库类型和版本未明确提及

## 项目结构
```
AI-Prompt/
├── frontend/           # 前端 React 项目
│   ├── public/         # 静态资源
│   └── src/            # 源代码
│       ├── components/ # UI 组件
│       ├── pages/      # 页面组件
│       ├── utils/      # 工具函数
│       └── App.js      # 应用入口
└── backend/            # 后端 SpringBoot 项目
    ├── src/            # 源代码
    │   ├── main/       # 主程序
    │   └── test/       # 测试代码
    └── pom.xml         # Maven 配置文件
```

## 快速开始
### 环境要求
- Node.js
- Java JDK
- Maven

### 安装步骤
1. 克隆仓库
```
git clone https://github.com/yourusername/ai-prompt.git
cd ai-prompt
```

2. 安装前端依赖
```
cd frontend
npm install
```

3. 安装后端依赖
```
cd backend
mvn install
```

### 运行项目
1. 启动后端服务
```
cd backend
mvn spring-boot:run
```

2. 启动前端服务
```
cd frontend
npm start
```

3. 在浏览器中访问 `http://localhost:3000`

## 使用示例
### 提示词生成
![提示词生成界面](https://space.coze.cn/s/QEZPGBuefIg/?width_height=1909x1064)

在左侧输入框中描述您的任务，点击"生成提示词"按钮，优化后的提示词将显示在右侧。

### 提示词库
![提示词库界面](https://space.coze.cn/s/QcoBG-bVWDI/?width_height=1920x1124)

浏览各种分类的提示词模板，点击"使用此模板"按钮快速应用。

## 贡献指南
### 提交问题反馈
- 通过 GitHub Issues 提交 bug 报告或功能建议
- 请包含详细描述和复现步骤

### 提交代码贡献
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开 Pull Request

### 代码风格
- 前端遵循 ESLint 配置
- 后端遵循 Java 代码规范

## 许可证
本项目采用 MIT 许可证 - 详见 LICENSE 文件

## 联系方式
- 作者：高桥凉介
- 开发日期：2025/8/28

## 致谢
感谢所有为本项目做出贡献的开发者和用户。

## 常见问题解答
### Q: 生成提示词需要多长时间？
A: 通常需要 6-10 秒的等待时间，感谢您的理解与支持！

### Q: 这个工具是否免费使用？
A: 是的，本工具完全免费。