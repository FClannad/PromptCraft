import './GlobalHeader.css'
import { useNavigate } from 'react-router-dom';
export default function Navbar() {

    const navigate = useNavigate();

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
        }
    ]


    return (
        <div id='GlobalHeader'>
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
                <div className='user-info'>
                    <img src="/src/assets/ADMIN.webp" alt="user-avatar" className='user-avatar' />
                    <div className='username'>高桥凉介</div>
                </div>
            </div>
        </div >
    )
}