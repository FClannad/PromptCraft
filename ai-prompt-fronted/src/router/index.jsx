// router/index.jsx
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'

// 1. 导入所有组件
import MainLayouts from '../layouts/MainLayout.jsx'
import UserLayouts from '../layouts/UserLayouts.jsx'
import Home from '../pages/Home.jsx'
import About from '../pages/About.jsx'
import Login from '../pages/user/Login.jsx'
import Register from '../pages/user/Register.jsx'
import NotFound from '../pages/NotFound.jsx' // 新增导入
import Dict from '../pages/Dict.jsx'
import UserInfo from '../pages/UserInfo.jsx'
import UserManager from '../pages/admin/UserManager.jsx'
import DictManager from '../pages/admin/DictManager.jsx'

// 2. 创建路由配置
const router = createBrowserRouter(
    createRoutesFromElements(
        <Route>
            {/* 主布局路由 */}
            <Route element={<MainLayouts />}>
                <Route index element={<Home />} />
                <Route path="/dict" index element={<Dict />} />
                <Route path="/about" element={<About />} />
                <Route path="/user/info" element={<UserInfo />} />
                <Route path="/user/manager" element={<UserManager />} />
                <Route path="/dict/manager" element={<DictManager />} />
            </Route>

            {/* 用户布局路由 */}
            <Route path="/user" element={<UserLayouts />}>
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
            </Route>

            {/* 404 页面 */}
            <Route path="*" element={<NotFound />} />
        </Route>
    )
)

export default router