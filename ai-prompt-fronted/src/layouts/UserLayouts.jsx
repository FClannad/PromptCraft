import { Outlet } from "react-router-dom";
import './UserLayouts.css';


export default function UserLayouts() {
    return (
        <div id="userLayout">
            <div className="header">
                <img src="/src/assets/logo.jpg" alt="logo" className="logo" width={68} />
                <div className="title">AI提示词生成器</div>
            </div>

            <div className="content">
                <Outlet />
            </div>
        </div>
    )
}