# Shadcn Admin 前端菜单配置指南

## 📋 目录
- [概述](#概述)
- [菜单系统架构](#菜单系统架构)
- [数据结构说明](#数据结构说明)
- [配置文件详解](#配置文件详解)
- [添加新菜单项](#添加新菜单项)
- [菜单类型说明](#菜单类型说明)
- [图标配置](#图标配置)
- [权限控制](#权限控制)
- [最佳实践](#最佳实践)
- [常见问题](#常见问题)

## 概述

Shadcn Admin 使用基于 **Shadcn UI Sidebar** 组件的菜单系统，支持多层级导航、图标显示、徽章提示、折叠展开等功能。菜单配置采用声明式数据驱动的方式，便于维护和扩展。

## 菜单系统架构

```
AppSidebar (主侧边栏组件)
├── SidebarHeader (头部)
│   └── TeamSwitcher (团队切换器)
├── SidebarContent (内容区)
│   └── NavGroup[] (导航组)
│       └── NavItem[] (导航项)
│           ├── NavLink (链接项)
│           └── NavCollapsible (可折叠项)
│               └── SubNavItem[] (子导航项)
└── SidebarFooter (底部)
    └── NavUser (用户信息)
```

## 数据结构说明

### 核心类型定义

```typescript
// 用户信息
type User = {
  name: string        // 用户名
  email: string       // 邮箱
  avatar: string      // 头像路径
}

// 团队信息
type Team = {
  name: string                // 团队名称
  logo: React.ElementType     // 团队图标组件
  plan: string               // 计划类型
}

// 基础导航项
type BaseNavItem = {
  title: string              // 显示标题
  badge?: string             // 徽章文本（可选）
  icon?: React.ElementType   // 图标组件（可选）
}

// 链接类型导航项
type NavLink = BaseNavItem & {
  url: string               // 路由地址
  items?: never            // 不包含子项
}

// 可折叠类型导航项
type NavCollapsible = BaseNavItem & {
  items: NavItem[]         // 子导航项数组
  url?: never             // 不包含直接链接
}

// 导航组
type NavGroup = {
  title: string           // 组标题
  items: NavItem[]        // 导航项数组
}

// 完整侧边栏数据
type SidebarData = {
  user: User              // 用户信息
  teams: Team[]           // 团队列表
  navGroups: NavGroup[]   // 导航组列表
}
```

## 配置文件详解

主要配置文件位于：`frontend/src/components/layout/data/sidebar-data.ts`

### 完整配置示例

```typescript
import {
  LayoutDashboard,
  ListTodo,
  Package,
  MessagesSquare,
  Users,
  Settings,
  // ... 其他图标
} from 'lucide-react'

export const sidebarData: SidebarData = {
  // 用户信息配置
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },

  // 团队列表配置
  teams: [
    {
      name: 'Shadcn Admin',
      logo: Command,
      plan: 'Vite + ShadcnUI',
    },
    // ... 更多团队
  ],

  // 导航组配置
  navGroups: [
    {
      title: 'General',
      items: [
        {
          title: 'Dashboard',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'Tasks',
          url: '/tasks',
          icon: ListTodo,
        },
        {
          title: 'Chats',
          url: '/chats',
          badge: '3',              // 显示徽章
          icon: MessagesSquare,
        },
        {
          title: 'Settings',       // 可折叠菜单
          icon: Settings,
          items: [
            {
              title: 'Profile',
              url: '/settings',
              icon: UserCog,
            },
            {
              title: 'Account',
              url: '/settings/account',
              icon: Wrench,
            },
            // ... 更多子项
          ],
        },
      ],
    },
    // ... 更多导航组
  ],
}
```

## 添加新菜单项

### 1. 添加简单链接菜单

```typescript
// 在对应的 navGroup.items 中添加
{
  title: '新功能',
  url: '/new-feature',
  icon: NewFeatureIcon,        // 可选
  badge: 'New',               // 可选
}
```

### 2. 添加带子菜单的折叠菜单

```typescript
{
  title: '管理中心',
  icon: Settings,
  items: [
    {
      title: '用户管理',
      url: '/admin/users',
      icon: Users,
    },
    {
      title: '系统设置',
      url: '/admin/system',
      icon: Cog,
    },
  ],
}
```

### 3. 添加新的导航组

```typescript
// 在 navGroups 数组中添加新组
{
  title: '新模块',
  items: [
    {
      title: '功能A',
      url: '/module/feature-a',
      icon: FeatureAIcon,
    },
    {
      title: '功能B',
      url: '/module/feature-b',
      icon: FeatureBIcon,
    },
  ],
}
```

## 菜单类型说明

### 1. 普通链接菜单 (NavLink)
- **用途**：直接跳转到指定页面
- **特点**：点击后直接导航，支持图标和徽章
- **示例**：Dashboard、Tasks、Users 等

### 2. 可折叠菜单 (NavCollapsible)
- **用途**：包含多个子页面的父级菜单
- **特点**：可展开/折叠，子项支持图标和徽章
- **示例**：Settings、Auth、Errors 等

### 3. 带徽章的菜单
- **用途**：显示未读消息数、新功能提示等
- **配置**：在菜单项中添加 `badge` 属性
- **示例**：Chats 菜单显示未读消息数

## 图标配置

### 1. 使用 Lucide React 图标

```typescript
import { 
  LayoutDashboard, 
  Settings, 
  Users 
} from 'lucide-react'

// 在菜单项中使用
{
  title: 'Dashboard',
  icon: LayoutDashboard,  // 直接传入图标组件
  url: '/',
}
```

### 2. 使用自定义图标

```typescript
import { CustomIcon } from '@/assets/custom-icons'

{
  title: '自定义功能',
  icon: CustomIcon,
  url: '/custom',
}
```

### 3. 常用图标推荐

| 功能类型 | 推荐图标 | 导入名称 |
|---------|---------|----------|
| 仪表盘 | 📊 | `LayoutDashboard` |
| 用户管理 | 👥 | `Users` |
| 设置 | ⚙️ | `Settings` |
| 消息/聊天 | 💬 | `MessagesSquare` |
| 任务 | ✅ | `ListTodo` |
| 应用 | 📦 | `Package` |
| 帮助 | ❓ | `HelpCircle` |
| 安全 | 🔒 | `ShieldCheck` |
| 通知 | 🔔 | `Bell` |
| 外观 | 🎨 | `Palette` |

## 权限控制

### 1. 基于角色的菜单显示

```typescript
// 可以在菜单配置中添加权限检查
const sidebarData: SidebarData = {
  navGroups: [
    {
      title: 'Admin Only',
      items: userRole === 'admin' ? [
        {
          title: '管理面板',
          url: '/admin',
          icon: Shield,
        }
      ] : [],
    }
  ]
}
```

### 2. 动态菜单生成

```typescript
// 根据用户权限动态生成菜单
function generateMenuByPermissions(permissions: string[]) {
  const menuItems = []
  
  if (permissions.includes('read:users')) {
    menuItems.push({
      title: '用户列表',
      url: '/users',
      icon: Users,
    })
  }
  
  if (permissions.includes('write:users')) {
    menuItems.push({
      title: '用户管理',
      url: '/users/manage',
      icon: UserCog,
    })
  }
  
  return menuItems
}
```

## 最佳实践

### 1. 菜单组织原则
- **按功能模块分组**：将相关功能放在同一导航组
- **控制层级深度**：建议最多2-3层，避免过深嵌套
- **合理使用徽章**：仅在需要用户注意时使用
- **保持一致性**：图标风格、命名规范要统一

### 2. 性能优化
- **图标懒加载**：大量图标时考虑按需导入
- **菜单数据缓存**：避免频繁重新计算菜单结构
- **权限检查优化**：将权限检查逻辑提取到独立函数

### 3. 用户体验
- **清晰的视觉层级**：使用适当的缩进和样式区分层级
- **响应式设计**：确保在不同屏幕尺寸下正常显示
- **快捷访问**：将常用功能放在显眼位置

### 4. 代码组织
```
components/layout/
├── data/
│   └── sidebar-data.ts      # 菜单数据配置
├── types.ts                 # 类型定义
├── app-sidebar.tsx          # 主侧边栏组件
├── nav-group.tsx           # 导航组组件
├── nav-user.tsx            # 用户信息组件
└── team-switcher.tsx       # 团队切换组件
```

## 常见问题

### Q1: 如何添加外部链接？
```typescript
{
  title: '外部文档',
  url: 'https://example.com',  // 外部链接
  icon: ExternalLink,
}
```

### Q2: 如何实现菜单的条件显示？
```typescript
// 使用条件渲染
const menuItems = [
  {
    title: 'Dashboard',
    url: '/',
    icon: LayoutDashboard,
  },
  // 仅管理员可见
  ...(isAdmin ? [{
    title: 'Admin Panel',
    url: '/admin',
    icon: Shield,
  }] : []),
]
```

### Q3: 如何自定义菜单样式？
在对应的组件文件中修改 CSS 类名或使用 Tailwind 类：

```typescript
// nav-group.tsx 中自定义样式
<SidebarMenuButton 
  className="custom-menu-style"
  // ...其他属性
>
```

### Q4: 如何实现菜单项的拖拽排序？
需要集成拖拽库（如 react-beautiful-dnd）并修改菜单数据结构：

```typescript
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'

// 在菜单组件中实现拖拽逻辑
```

### Q5: 如何添加菜单搜索功能？
可以在 SidebarHeader 中添加搜索组件：

```typescript
// 在 app-sidebar.tsx 中
<SidebarHeader>
  <TeamSwitcher teams={sidebarData.teams} />
  <MenuSearch onSearch={handleMenuSearch} />
</SidebarHeader>
```

## 相关文件路径

- **菜单数据配置**: `frontend/src/components/layout/data/sidebar-data.ts`
- **类型定义**: `frontend/src/components/layout/types.ts`
- **主侧边栏组件**: `frontend/src/components/layout/app-sidebar.tsx`
- **导航组组件**: `frontend/src/components/layout/nav-group.tsx`
- **用户信息组件**: `frontend/src/components/layout/nav-user.tsx`
- **团队切换组件**: `frontend/src/components/layout/team-switcher.tsx`

## 更新日志

- **2024-10-03**: 创建初始版本菜单配置指南
- **2024-10-03**: 添加主题系统集成说明
- **2024-10-03**: 完善权限控制和最佳实践部分

---

📝 **注意**: 修改菜单配置后，建议重启开发服务器以确保更改生效。如有问题，请参考项目的 TypeScript 类型检查提示。
