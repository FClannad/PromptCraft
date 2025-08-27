import { useState } from 'react';
import { Input, Tabs, Card, Tag, Button, Pagination, Modal } from "antd";
import { SearchOutlined } from '@ant-design/icons';
import './Dict.css';

const { TabPane } = Tabs;
const { Meta } = Card;

// 扩展的提示词数据
const promptCategories = [
    {
        key: 'all',
        name: '全部',
        prompts: [
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码解释',
                description: '解释给定代码的功能和逻辑',
                tags: ['分析', '理解'],
                content: '请解释以下{语言}代码的功能和实现逻辑:\n{代码}'
            },
            {
                title: '代码调试',
                description: '帮助查找和修复代码中的错误',
                tags: ['错误', '修复'],
                content: '以下{语言}代码有问题:\n{代码}\n请帮我找出错误并修复'
            },
            {
                title: '算法实现',
                description: '实现特定算法的代码',
                tags: ['数据结构', '优化'],
                content: '请用{语言}实现{算法名称}算法，要求{要求}'
            },
            {
                title: 'API文档',
                description: '生成API接口文档',
                tags: ['文档', 'REST'],
                content: '请为以下{语言}代码生成API文档:\n{代码}'
            },
            {
                title: '单元测试',
                description: '为代码生成单元测试',
                tags: ['测试', '质量'],
                content: '请为以下{语言}代码编写单元测试:\n{代码}'
            }
        ]
    },
    {
        key: 'coding',
        name: '编程开发',
        prompts: [
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码生成',
                description: '生成各种编程语言的代码片段',
                tags: ['Python', 'JavaScript', 'Java'],
                content: '请用{语言}编写一个{功能}的代码，要求{要求}'
            },
            {
                title: '代码解释',
                description: '解释给定代码的功能和逻辑',
                tags: ['分析', '理解'],
                content: '请解释以下{语言}代码的功能和实现逻辑:\n{代码}'
            },
            {
                title: '代码调试',
                description: '帮助查找和修复代码中的错误',
                tags: ['错误', '修复'],
                content: '以下{语言}代码有问题:\n{代码}\n请帮我找出错误并修复'
            },
            {
                title: '算法实现',
                description: '实现特定算法的代码',
                tags: ['数据结构', '优化'],
                content: '请用{语言}实现{算法名称}算法，要求{要求}'
            },
            {
                title: 'API文档',
                description: '生成API接口文档',
                tags: ['文档', 'REST'],
                content: '请为以下{语言}代码生成API文档:\n{代码}'
            },
            {
                title: '单元测试',
                description: '为代码生成单元测试',
                tags: ['测试', '质量'],
                content: '请为以下{语言}代码编写单元测试:\n{代码}'
            }
        ]
    },
    {
        key: 'writing',
        name: '内容创作',
        prompts: [
            {
                title: '文章撰写',
                description: '根据主题撰写结构完整的文章',
                tags: ['SEO', '长文'],
                content: '请撰写一篇关于{主题}的文章，要求{要求}'
            },
            {
                title: '文案优化',
                description: '优化现有文案的表达效果',
                tags: ['营销', '简洁'],
                content: '请优化以下文案，使其更加{目标}:\n{原文}'
            },
            {
                title: '诗歌创作',
                description: '根据主题创作诗歌',
                tags: ['文学', '创意'],
                content: '请创作一首关于{主题}的{诗歌类型}诗'
            },
            {
                title: '故事创作',
                description: '根据提示创作短篇故事',
                tags: ['小说', '叙事'],
                content: '请创作一个关于{主题}的短篇故事，要求{要求}'
            },
            {
                title: '产品描述',
                description: '撰写吸引人的产品描述',
                tags: ['电商', '销售'],
                content: '请为{产品名称}撰写产品描述，突出{卖点}'
            },
            {
                title: '社交媒体',
                description: '撰写社交媒体帖子',
                tags: ['Twitter', 'LinkedIn'],
                content: '请为{平台}撰写关于{主题}的帖子，风格{风格}'
            }
        ]
    },
    {
        key: 'productivity',
        name: '效率工具',
        prompts: [
            {
                title: '会议纪要',
                description: '从会议录音或笔记生成结构化纪要',
                tags: ['办公', '总结'],
                content: '请根据以下会议内容生成结构化纪要:\n{内容}'
            },
            {
                title: '邮件撰写',
                description: '帮助撰写专业邮件',
                tags: ['商务', '沟通'],
                content: '请帮我写一封关于{主题}的邮件，收件人是{对象}，内容是{要点}'
            },
            {
                title: '学习计划',
                description: '制定个性化的学习计划',
                tags: ['教育', '规划'],
                content: '我想学习{主题}，请帮我制定一个为期{时间}的学习计划'
            },
            {
                title: '简历优化',
                description: '优化简历内容和结构',
                tags: ['求职', 'HR'],
                content: '请优化以下简历内容，针对{职位}职位'
            },
            {
                title: '时间管理',
                description: '制定高效的时间管理方案',
                tags: ['GTD', '番茄钟'],
                content: '请为{场景}设计一个时间管理方案'
            }
        ]
    },
    {
        key: 'translation',
        name: '翻译相关',
        prompts: [
            {
                title: '文本翻译',
                description: '高质量文本翻译',
                tags: ['多语言', '本地化'],
                content: '请将以下{源语言}文本翻译成{目标语言}:\n{文本}'
            },
            {
                title: '翻译校对',
                description: '检查并改进现有翻译',
                tags: ['质量', '润色'],
                content: '请校对以下{目标语言}翻译，确保准确自然:\n{翻译文本}\n原文:\n{原文}'
            },
            {
                title: '术语表',
                description: '创建专业术语翻译对照表',
                tags: ['词典', '一致性'],
                content: '请为{领域}创建{源语言}到{目标语言}的术语表'
            }
        ]
    }
];


export default function Dict() {

    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 8; // 每页显示6个卡片

    const getCurrentPagePrompts = (prompts) => {
        const startIndex = (currentPage - 1) * pageSize;
        return prompts.slice(startIndex, startIndex + pageSize);
    };


    //使用此模板对话框
    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <div id="dict">
            {/* 使用模板对话弹窗 */}
            <div className='dict-modal'>
                <Modal
                    cancelText="取消"
                    okText="确定"
                    centered
                    title="关键词替换"
                    closable={{ 'aria-label': 'Custom Close Button' }}
                    open={isModalOpen}
                    onOk={handleOk}
                    onCancel={handleCancel}
                >
                    <div className='form-item' style={{ marginTop: '1rem' }}>
                        <label className='label'>标题:</label>
                        <Input type="text" id="title" style={{ width: '60%', marginLeft: '1rem' }} />
                    </div>
                </Modal>
            </div>


            <div className="dict-header">
                <h1 className="dict-title">提示词库</h1>
                <p className="dict-subtitle">探索经典高效的AI提示词模板</p>

                <div className="dict-search">
                    <Input
                        placeholder="搜索提示词..."
                        prefix={<SearchOutlined />}
                        allowClear
                        size="large"
                    />
                </div>
            </div>


            <div className="dict-content">
                <Tabs defaultActiveKey="all" size="large">
                    {promptCategories.map(category => (
                        <TabPane tab={category.name} key={category.key}>
                            <div className="prompt-grid">
                                {getCurrentPagePrompts(category.prompts).map((prompt, index) => (
                                    <Card
                                        key={index}
                                        className="prompt-card"
                                        hoverable
                                        actions={[
                                            <Button type="primary" ghost onClick={showModal}>使用此模板</Button>
                                        ]}
                                    >
                                        <Meta
                                            title={prompt.title}
                                            description={prompt.description}
                                        />
                                        <div className="prompt-tags">
                                            {prompt.tags.map((tag, i) => (
                                                <Tag key={i}>{tag}</Tag>
                                            ))}
                                        </div>
                                        <div className="prompt-content">
                                            {prompt.content}
                                        </div>
                                    </Card>
                                ))}
                            </div>
                            <div className="pagination-wrapper">
                                <Pagination
                                    current={currentPage}
                                    total={category.prompts.length}
                                    pageSize={pageSize}
                                    onChange={(page) => setCurrentPage(page)}
                                    showSizeChanger={false}
                                />
                            </div>
                        </TabPane>
                    ))}
                </Tabs>
            </div>
        </div>
    )
}
