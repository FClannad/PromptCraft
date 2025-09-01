import { Button, message } from "antd";
import './Home.css'
import { PoweroffOutlined, CopyOutlined } from '@ant-design/icons';
import { useEffect, useRef, useState } from "react";
import generateOutputText from "../api/GenerateController.js";
import { useLocation } from "react-router-dom";

export default function Home() {

    // 在组件顶部新增状态
    const [isAutoGenerating, setIsAutoGenerating] = useState(false);

    const [messageApi, contextHolder] = message.useMessage();
    // 修复：根据按钮数量初始化对应长度的数组
    const [loadings, setLoadings] = useState([false]);

    const inputRef = useRef(null);
    const handleStartExpre = () => {
        inputRef.current?.focus()
        inputRef.current?.select()
    }

    const handleGoAbout = () => {
        window.location.href = '/about'
    }


    const [inputText, setInputText] = useState('');
    const [outputText, setOutputText] = useState('');

    const doDelteInput = () => {
        setInputText('');
        inputRef.current?.focus()
    }

    const doDelteOutput = () => {
        setOutputText('');
    }


    const handleInputChange = (e) => {
        setInputText(e.target.value);

    }

    const handleoutputChange = (e) => {
        setOutputText(e.target.value)
    }


    //是否可以复制、加载状态
    const [isCopy, setIsCopy] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(outputText)
        messageApi.open({
            type: 'success',
            content: '复制成功',
        })
    }

    const enterLoading = async (index) => {
        try {
            setLoadings((pre) => {
                const newLoadings = [...pre]
                newLoadings[index] = true
                return newLoadings
            })

            const res = await generateOutputText(inputText)
            if (res?.data?.code === 0) {
                setOutputText(res.data.data)
                messageApi.open({
                    type: 'success',
                    content: '生成成功',
                })
                setIsCopy(true)
            } else {
                messageApi.open({
                    type: 'error',
                    content: '生成失败',
                })
            }
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '生成失败',
            })
        } finally {
            setLoadings((pre) => {
                const newLoadings = [...pre]
                newLoadings[index] = false
                return newLoadings
            })
        }
    };

    //接收数据发送请求
    const location = useLocation()
    const receivedData = location.state?.content;
    console.log(receivedData);


    // 新增 useEffect 处理路由参数
    useEffect(() => {
        if (receivedData) {
            // 1. 填充输入框
            setInputText(receivedData);

            // 2. 标记需要自动生成
            setIsAutoGenerating(true);
        }
    }, [receivedData]); // 依赖 receivedData 变化

    // 新增 useEffect 处理自动生成
    useEffect(() => {
        if (isAutoGenerating && inputText) {
            // 3. 调用生成方法（假设按钮索引为 1）
            enterLoading(1);

            // 4. 重置标记
            setIsAutoGenerating(false);
        }
    }, [isAutoGenerating, inputText]); // 依赖自动生成标记和输入内容


    return (
        <div id="home">

            {/* 消息提示弹窗 */}
            {contextHolder}

            {/* 网站描述标题和内容 */}
            <div className="description">
                <div className="description-title">AI提示词生成器-快速创建完美提示词</div>
                <div className="description-content">为ChatGPT、Claude、Gemini等AI模型生成优化提示词,运用先进提示词工程技术,将您的想法转化为强大的提示词,每次都能获得更好的AI回答效果</div>
                <div className="button-group">
                    <Button type="primary" onClick={handleStartExpre}>立即体验</Button>
                    <Button onClick={handleGoAbout}>了解更多</Button>
                </div>
                <div className="tips">
                    <img src="/src/assets/礼物.png" alt="礼物" width={16} className="tips-icon" />
                    <span className="tips-text">免费提示词生成器可用</span>
                </div>


                {/* 生成器部分 */}
                <div className="maker">
                    <div className="maker-title">
                        <img src="/src/assets/雪花.png" alt="雪花" width={28} className="maker-title-icon" />
                        <span className="maker-title-text">提示词生成器</span>
                        <div className="maker-subtitle-text">将您的想法转化为专业的提示词</div>
                    </div>

                    <div className="maker-title-content">
                        <div className="left-title-text">
                            <div>您的任务描述</div>
                            <img src="/src/assets/删除.png" alt="delete" width={20} onClick={doDelteInput} />
                        </div>
                        <div className="right-title-text">
                            <span>优化后的提示词</span>
                            <img src="/src/assets/删除.png" alt="delete" width={20} onClick={doDelteOutput} />
                        </div>
                    </div>

                    <div className="maker-content">
                        <textarea className="left-content"
                            ref={inputRef}
                            value={inputText} type="text"
                            onChange={handleInputChange}
                            placeholder="请输入您的原始任务提示词,例如：写一份快速排序的c++代码"
                        />


                        <textarea
                            className="right-content"
                            value={outputText}
                            onChange={handleoutputChange}
                            placeholder="优化后的提示词将在这里显示"
                        />

                    </div>

                    <div className="maker-button">
                        {
                            isCopy ? (
                                <Button
                                    className="copy-button"
                                    style={{ background: '#86ec92', marginRight: '2rem' }}
                                    icon={<CopyOutlined />}
                                    onClick={handleCopy}
                                >
                                    复制提示词
                                </Button>
                            ) : (
                                <></>
                            )
                        }
                        <Button
                            type="primary"
                            icon={<PoweroffOutlined />}
                            loading={loadings[1]}
                            onClick={() => enterLoading(1)}
                        >
                            生成提示词
                        </Button>
                    </div>
                </div>
            </div>

        </div>
    )
}