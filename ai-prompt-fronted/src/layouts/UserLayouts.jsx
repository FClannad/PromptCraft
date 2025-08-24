import { Outlet } from "react-router-dom";

export default function UserLayouts() {
    return (
        <div className="user-layout">
            用户布局
            <div className="haeder">header</div>
            <div className="content">
                <Outlet />
            </div>
        </div>
    )
}