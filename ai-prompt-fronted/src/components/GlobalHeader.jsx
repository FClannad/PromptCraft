import './GlobalHeader.css'
export default function Navbar() {
    return (
        <div id='GlobalHeader'>
            <div className='logo'>
                <img src="/src/assets/logo.jpg" alt="logo" className='logo-img' />
                <div className='logo-title'>ai prompt</div>
            </div>
            <div className='nav'>

                <div className='nav-item'>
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
                </div>
            </div>
            <div className='user'>
                <div>用户头像</div>
                <div>高桥凉介</div>
            </div>
        </div >
    )
}