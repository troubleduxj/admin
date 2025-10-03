本项目shadcn-admin是一个管理后台基础项目

### 项目技术栈
#### 前端：

shadcn-admin（现代 UI）

React Query / TanStack Query（数据请求）

Clerk（如果要外部登录集成）

#### 后端：

FastAPI（主业务逻辑）

FastAPI-Admin（管理后台）

SQLAlchemy + Alembic（数据库迁移）

#### 数据库：

PostgreSQL（企业级首选）

SQLite（本地开发）

### 项目结构

fastapi-react-starter/
│── backend/          # FastAPI 后端
│   ├── app/          # 主应用目录
│   │   ├── api/      # API 路由
│   │   ├── core/     # 配置、安全、JWT 工具
│   │   ├── db/       # 数据库配置、模型
│   │   ├── models/   # SQLAlchemy 数据模型
│   │   ├── schemas/  # Pydantic 数据验证
│   │   └── services/ # 业务逻辑
│   └── tests/        # 后端测试
│
│── frontend/         # React 前端
│   ├── src/
│   │   ├── components/   # 通用组件
│   │   ├── context/      # 全局上下文（如AuthProvider）
│   │   ├── hooks/        # 自定义 React Hooks
│   │   ├── pages/        # 页面
│   │   └── services/     # 与后端交互（fetch/axios）
│
│── docker-compose.yml
│── .env
│── Makefile

### 开发步骤

#### 后端

搭建 FastAPI 项目

引入 FastAPI-Admin（配置用户、角色、菜单、配置表）

提供统一 API（认证、菜单、配置、业务接口）

#### 前端

基于 shadcn-admin 创建前端框架

登录页对接 FastAPI 的 /auth/login

侧边栏调用 /system/menus 动态渲染

表格/表单用 API 数据驱动

#### 整合测试

测试用户登录 & 权限控制

测试菜单动态渲染

测试 CRUD 界面