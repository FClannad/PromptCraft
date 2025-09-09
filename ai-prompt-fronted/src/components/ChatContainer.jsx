import React, { useState, useEffect, useRef } from 'react';
import { message as antdMessage } from 'antd';
import MessageList from './MessageList';
import InputArea from './InputArea';
import './ChatContainer.css';

const ChatContainer = () => {
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [messageApi, contextHolder] = antdMessage.useMessage();
    const eventSourceRef = useRef(null);

    // 添加欢迎消息
    useEffect(() => {
        const welcomeMessage = {
            id: 'welcome',
            role: 'assistant',
            content: '你好！我是AI提示词生成助手。请告诉我你想要生成什么样的提示词，我会帮你优化并生成高质量的提示词。',
            timestamp: new Date(),
            isComplete: true
        };
        setMessages([welcomeMessage]);
    }, []);

    const handleSendMessage = async (content) => {
        if (!content.trim() || isLoading) return;

        // 添加用户消息
        const userMessage = {
            id: Date.now(),
            role: 'user',
            content: content.trim(),
            timestamp: new Date(),
            isComplete: true
        };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        // 创建助手消息占位符
        const assistantMessage = {
            id: Date.now() + 1,
            role: 'assistant',
            content: '',
            timestamp: new Date(),
            isComplete: false,
            isStreaming: true
        };
        setMessages(prev => [...prev, assistantMessage]);

        try {
            await sendStreamMessage(content, assistantMessage.id);
        } catch (error) {
            messageApi.error('发送消息失败: ' + error.message);
            // 移除失败的消息
            setMessages(prev => prev.filter(msg => msg.id !== assistantMessage.id));
        } finally {
            setIsLoading(false);
        }
    };

    const sendStreamMessage = (content, messageId) => {
        return new Promise((resolve, reject) => {
            // 关闭之前的连接
            if (eventSourceRef.current) {
                eventSourceRef.current.close();
            }

            console.log('开始建立SSE连接:', content);

            const eventSource = new EventSource(
                `http://localhost:8080/api/chat/stream?message=${encodeURIComponent(content)}`
            );
            eventSourceRef.current = eventSource;

            let fullText = ''; // 完整接收的文本
            let hasError = false;

            eventSource.onopen = (event) => {
                console.log('SSE连接已建立', event);
            };

            eventSource.addEventListener('start', (event) => {
                console.log('开始接收消息:', event.data);
            });

            eventSource.addEventListener('message', (event) => {
                const chunk = event.data;
                if (chunk && !hasError) {
                    fullText += chunk;
                    console.log('接收到数据块:', chunk);
                    // 不立即更新显示，等待接收完成
                }
            });

            eventSource.addEventListener('done', (event) => {
                console.log('消息接收完成，开始打字效果，总长度:', fullText.length);
                if (!hasError) {
                    // 接收完成后，设置完整文本并开始打字效果
                    setMessages(prev => prev.map(msg =>
                        msg.id === messageId
                            ? {
                                ...msg,
                                content: fullText,
                                isComplete: false,
                                isStreaming: true,
                                shouldStartTyping: true // 新增标记，表示应该开始打字
                            }
                            : msg
                    ));
                }
                eventSource.close();
                eventSourceRef.current = null;
                resolve();
            });

            eventSource.addEventListener('error', (event) => {
                console.error('SSE error事件:', event);
                hasError = true;
                const errorData = event.data || '生成失败，请重试';
                setMessages(prev => prev.map(msg =>
                    msg.id === messageId
                        ? { ...msg, content: errorData, isComplete: true, isStreaming: false, isError: true }
                        : msg
                ));
                eventSource.close();
                eventSourceRef.current = null;
                reject(new Error(errorData));
            });

            eventSource.onerror = (error) => {
                console.error('EventSource onerror:', error);
                console.error('EventSource readyState:', eventSource.readyState);

                // 只有在连接真正失败时才处理错误
                if (eventSource.readyState === EventSource.CLOSED) {
                    setMessages(prev => prev.map(msg =>
                        msg.id === messageId
                            ? { ...msg, content: '连接失败，请检查网络或重试', isComplete: true, isStreaming: false, isError: true }
                            : msg
                    ));
                    eventSource.close();
                    eventSourceRef.current = null;
                    reject(new Error('连接失败'));
                }
            };
        });
    };

    // 清理连接
    useEffect(() => {
        return () => {
            if (eventSourceRef.current) {
                eventSourceRef.current.close();
            }
        };
    }, []);

    const handleClearChat = () => {
        setMessages([]);
        if (eventSourceRef.current) {
            eventSourceRef.current.close();
            eventSourceRef.current = null;
        }
        setIsLoading(false);
    };

    const handleStopGeneration = () => {
        if (eventSourceRef.current) {
            eventSourceRef.current.close();
            eventSourceRef.current = null;
        }
        setIsLoading(false);
    };

    // 打字完成回调
    const handleTypingComplete = (messageId) => {
        setMessages(prev => prev.map(msg =>
            msg.id === messageId
                ? {
                    ...msg,
                    isComplete: true,
                    isStreaming: false,
                    shouldStartTyping: false // 清除打字触发标记
                }
                : msg
        ));
        setIsLoading(false);
    };

    return (
        <div className="chat-container">
            {contextHolder}
            <div className="chat-header">
                <h2>AI提示词生成助手</h2>
                <div className="chat-actions">
                    {isLoading && (
                        <button 
                            className="stop-button"
                            onClick={handleStopGeneration}
                        >
                            停止生成
                        </button>
                    )}
                    <button 
                        className="clear-button"
                        onClick={handleClearChat}
                        disabled={isLoading}
                    >
                        清空对话
                    </button>
                </div>
            </div>
            
            <MessageList
                messages={messages}
                onTypingComplete={handleTypingComplete}
            />
            
            <InputArea 
                onSend={handleSendMessage} 
                disabled={isLoading}
                placeholder={isLoading ? "正在生成中..." : "请输入你想要生成的提示词描述..."}
            />
        </div>
    );
};

export default ChatContainer;
