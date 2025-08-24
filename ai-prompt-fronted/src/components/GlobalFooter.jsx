import './GlobalFooter.css'
export default function Footer() {
    return (
        <div className="footer">
            <div className='links'>
                <div>
                    <a className='link'>关于我们</a>
                    <a className='link'>使用条款</a>
                    <a className='link'>隐私政策</a>
                    <a className='link'>常见问题</a>
                </div>
            </div>
            <div className='copyright'>@copyright ai prompt 保留所有权利</div>
        </div>
    )
}