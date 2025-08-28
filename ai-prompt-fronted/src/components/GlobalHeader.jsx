import './GlobalHeader.css'
import { useNavigate } from 'react-router-dom';
import { Button, Dropdown, message } from 'antd';
import { userLogout } from '../api/user.js';
import { useUserStore } from '../store/user.js';
import { defaultAvatar } from '../constant/index.js';
export default function Navbar() {

    const user = useUserStore(state => state.user);
    const isLogin = useUserStore(state => state.isLogin);
    const hasHydrated = useUserStore(state => state._hasHydrated);

    // 等待hydration完成
    if (!hasHydrated) {
        return <div>Loading...</div>; // 或返回骨架屏等
    }


    const navigate = useNavigate();
    const [messageApi, contextHolder] = message.useMessage();


    const navCOntent = [
        {
            title: '生成器',
            icon: '/src/assets/生成代码.png',
            path: '/'
        },
        {
            title: '提示词库',
            icon: '/src/assets/数据字典.png',
            path: '/dict'

        },
        {
            title: '关于',
            icon: '/src/assets/关于.png',
            path: '/about'
        },
        {
            title: '用户管理',
            icon: '/src/assets/用户.png',
            path: '/user/manager'
        },
        {
            title: '模板管理',
            icon: '/src/assets/模板.png',
            path: '/dict/manager'
        }
    ]


    const handleLogout = async () => {
        const res = await userLogout();

        if (res?.data?.code === 0) {
            messageApi.success('退出登录')
            useUserStore.getState().logout();
            setTimeout(() => {
                navigate('/user/login', { replace: true })
            }, 1000)
        } else {
            messageApi.error('退出登录失败')
        }

    }

    const items = [
        {
            key: 'center',
            label: (
                <div onClick={() => navigate('/user/info')}>
                    个人中心
                </div>)
        },
        {
            key: 'logout',
            label: (
                <div onClick={handleLogout}>
                    退出登录
                </div>
            ),
        },
    ];




    return (
        <div id='GlobalHeader'>
            {contextHolder}
            <div className='logo'>
                <img src="/src/assets/logo.jpg" alt="logo" className='logo-img' />
                <div className='logo-title'>AI Prompt</div>
            </div>
            <div className='nav'>

                {navCOntent.map((item, index) => (
                    <div key={index} className='nav-item' onClick={() => {
                        navigate(item.path)
                    }}>
                        <img src={item.icon} alt={item.title} width={16} />
                        <span style={{ marginLeft: '4px' }}>{item.title}</span>
                    </div>
                ))}

                {/* <div className='nav-item'>
                    <img src="/src/assets/生成代码.png" alt="maker" width={16} />
                    <span style={{ marginLeft: '4px' }}>生成器</span>
                </div>

                <div className='nav-item'>
                    <img src='/src/assets/数据字典.png' alt='dict' width={14} />
                    <span style={{ marginLeft: '4px' }}>提示词库</span>
                </div>

                <div className='nav-item'>
                    <img src='/src/assets/关于.png' alt='dict' width={16} />
                    <span style={{ marginLeft: '4px' }}>关于</span>
                </div> */}
            </div>
            <div className='user'>

                {
                    isLogin ? (
                        <Dropdown menu={{ items }} placement="bottom" arrow>
                            <div className='user-info'>
                                <img src={user.userAvatar || defaultAvatar} alt="user-avatar" className='user-avatar' />
                                <div className='username'>{user.userName || '匿名'}</div>
                            </div>
                        </Dropdown>
                    ) : (
                        <Button className='user-info' type='primary' onClick={() => { navigate('/user/login') }}>
                            登录
                        </Button>
                    )
                }

            </div>
        </div >
    )
}