import { useEffect, useState } from 'react';
import { Input, Tabs, Card, Tag, Button, Pagination, Modal, message } from "antd";
import { SearchOutlined } from '@ant-design/icons';
import './Dict.css';
import { getCategories, getPromptList } from '../api/dict.js'
import { useNavigate } from 'react-router-dom';

const { Meta } = Card;
const { messageApi } = message;


export default function Dict() {

    const navigate = useNavigate()
    //使用此模板对话框
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [usePrompt, setUsePrompt] = useState(null)

    const [formData, setFormData] = useState({})

    const handleInputChange = (event) => {
        const { name, content } = event;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: content,
        }));

    }
    const showModal = (prompt) => {
        console.log(prompt);
        setUsePrompt(prompt)
        setIsModalOpen(true);
    };


    const replaceKeyword = (content, keywords) => {
        return content.replace(/\$\{(\w+)\}/g, (match, key) => {
            return keywords[key] !== undefined ? keywords[key] : match;
        });
    };

    const handleOk = async () => {
        // 先进行替换操作（使用当前表单数据）
        const templateContent = replaceKeyword(usePrompt.content, formData);

        // 再清空表单
        setFormData({});

        // 后续操作
        console.log(templateContent);
        navigate('/', {
            state: {
                content: templateContent
            }
        })

        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setFormData({});
        setIsModalOpen(false);

    };


    const [categories, setCategories] = useState([]);
    //获取分类
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await getCategories()
                console.log(res.data.data);

                setCategories(['全部', ...res.data.data])

            } catch (error) {
                messageApi.error('获取分类失败')
            }
        }
        fetchCategories();

        console.log('分类', categories);

    }, [])

    //获取提示词模板

    const [loading, setLoading] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [prompts, setPrompts] = useState([]);
    const [total, setTotal] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [activeKey, setActiveKey] = useState('全部');
    const pageSize = 8; // 每页显示8个卡片

    // 解析方法
    const parseTags = (tagString) => {
        try {
            // 1. 替换单引号为双引号
            const jsonString = tagString
                .replace(/'/g, '"')
                .replace(/\[/g, '[')
                .replace(/\]/g, ']');

            // 2. 解析为数组
            return JSON.parse(jsonString);
        } catch (error) {
            console.error('标签解析失败:', error);
            return []; // 返回空数组作为兜底
        }
    };

    const fetchPrompts = async (category = 'all', page = 1) => {
        setLoading(true);
        try {
            const params = {
                current: page,
                pageSize: pageSize,
                category: category === '全部' ? null : category,
                title: searchText
            };

            const response = await getPromptList(params);
            const processedRecords = response.data?.data.records.map(item => ({
                ...item,
                tags: parseTags(item.tags), // 直接解析为数组
                templateKeys: parseTags(item.templateKeys)
            }));
            setPrompts(processedRecords);
            setTotal(response.data.data.total);
            setCurrentPage(page);
        } catch (error) {
            console.error('获取提示词失败:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPrompts(activeKey, currentPage);

    }, [activeKey, currentPage, searchText])


    // 处理分类切换
    const handleTabChange = (key) => {
        setActiveKey(categories[key]);
        setCurrentPage(1); // 切换分类时重置页码
    };

    // 处理搜索
    const handleSearch = (e) => {
        setSearchText(e.target.value);
        setCurrentPage(1); // 搜索时重置页码
    };


    //获取当前活动key
    const getCurrentCategory = (key) => {
        return categories.findIndex((item) => item === key);
    }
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

                    {
                        usePrompt?.templateKeys.map((item, index) => {
                            return <div key={index} style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ Width: '60%' }}>{item}:</div>
                                <Input type="text"
                                    id={`key${index}`}
                                    style={{ width: '75%' }}
                                    name={item}
                                    placeholder={`请输入${item}`}
                                    value={formData[item]}
                                    onChange={(e) => handleInputChange({ name: item, content: e.target.value })}
                                />
                            </div>
                        })
                    }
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
                        onChange={handleSearch}
                        value={searchText}
                    />
                </div>
            </div>


            <div className="dict-content">
                {
                    loading ? (
                        <div>加载中...</div>
                    ) : (
                        <Tabs
                            activeKey={getCurrentCategory(activeKey)}
                            onChange={handleTabChange}
                            size="large"
                            items={categories?.map((category, index) => ({
                                key: index,
                                label: category,
                                children: (
                                    <>
                                        {
                                            loading ? (
                                                <div>加载中...</div>
                                            ) : (
                                                <div className="prompt-grid">
                                                    {prompts?.map((prompt, index) => (
                                                        <Card
                                                            key={index}
                                                            className="prompt-card"
                                                            hoverable
                                                            actions={[
                                                                <Button type="primary" ghost onClick={() => showModal(prompt)}>使用此模板</Button>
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
                                            )
                                        }
                                        <div className="pagination-wrapper">
                                            <Pagination
                                                current={currentPage}
                                                total={total}
                                                pageSize={pageSize}
                                                onChange={(page) => setCurrentPage(page)}
                                                showSizeChanger={false}
                                            />
                                        </div>
                                    </>
                                )
                            }))}
                        />
                    )
                }
            </div>
        </div>
    )
}
