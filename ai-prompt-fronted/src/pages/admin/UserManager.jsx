import './UserManager.css'
import { Button, Form, Input, Modal, Space, Table, message } from 'antd'
import { useEffect, useState } from 'react'
import { addUser, deleteUser, getUserList, updateUser } from '../../api/user'

export default function UserManager() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchParams, setSearchParams] = useState({})
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [currentUser, setCurrentUser] = useState(null)
    const [form] = Form.useForm()
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
    })

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: '账号',
            dataIndex: 'userAccount',
            key: 'userAccount',
        },
        {
            title: '昵称',
            dataIndex: 'userName',
            key: 'userName',
        },
        {
            title: '角色',
            dataIndex: 'userRole',
            key: 'userRole',
        },
        {
            title: '创建时间',
            dataIndex: 'createTime',
            key: 'createTime',
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button type="link" onClick={() => showModal(record)}>编辑</Button>
                    <Button
                        type="link"
                        danger
                        onClick={() => handleDelete(record.id)}
                    >
                        删除
                    </Button>
                </Space>
            ),
        },
    ]

    const fetchData = async (params = {}) => {
        setLoading(true)
        try {
            const res = await getUserList({
                ...params,
                page: pagination.current,
                pageSize: pagination.pageSize,
            })
            setData(res.data.data.records || [])
            setPagination({
                ...pagination,
                total: res.data.total,
            })
        } catch (error) {
            message.error('获取用户列表失败')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteUser(id)
            message.success('删除成功')
            fetchData(searchParams)
        } catch (error) {
            message.error('删除失败')
        }
    }

    const handleSearch = (values) => {
        setSearchParams(values)
        fetchData(values)
    }

    const handleReset = () => {
        form.resetFields()
        setSearchParams({})
        fetchData()
    }

    const showModal = (user = null) => {
        setCurrentUser(user)
        form.setFieldsValue(user || {
            userAccount: '',
            userPassword: '',
            userName: '',
            userRole: 'user'
        })
        setIsModalOpen(true)
    }

    const handleOk = async () => {
        try {
            const values = await form.validateFields()
            if (currentUser) {
                await updateUser({ ...values, id: currentUser.id })
                message.success('更新成功')
            } else {
                await addUser(values)
                message.success('添加成功')
            }
            setIsModalOpen(false)
            fetchData(searchParams)
        } catch (error) {
            console.error('提交失败:', error)
        }
    }

    const handleCancel = () => {
        setIsModalOpen(false)
    }

    useEffect(() => {
        fetchData()
    }, [pagination.current])

    return (
        <div className="user-manager">
            <div className="search-bar">
                <Form form={form} onFinish={handleSearch} layout="inline">
                    <Form.Item name="userAccount">
                        <Input placeholder="账号" />
                    </Form.Item>
                    <Form.Item name="userName">
                        <Input placeholder="昵称" />
                    </Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit">搜索</Button>
                        <Button onClick={handleReset}>重置</Button>
                        <Button type="primary" onClick={() => showModal()}>添加用户</Button>
                    </Space>
                </Form>
            </div>
            <Table
                columns={columns}
                dataSource={data}
                rowKey="id"
                loading={loading}
                pagination={pagination}
                onChange={(pagination) => setPagination(pagination)}
            />

            <Modal
                cancelText="取消"
                okText="确定"
                title={currentUser ? '编辑用户' : '添加用户'}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="userAccount"
                        label="账号"
                        rules={[{ required: true, message: '请输入账号' }]}
                    >
                        <Input />
                    </Form.Item>
                    {!currentUser && (
                        <Form.Item
                            name="userPassword"
                            label="密码"
                            rules={[{ required: true, message: '请输入密码' }]}
                        >
                            <Input.Password />
                        </Form.Item>
                    )}
                    <Form.Item
                        name="userName"
                        label="昵称"
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="userRole"
                        label="角色"
                    >
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    )
}