# 系统基础菜单案例

## 📋 概述

本文档提供了一个完整的系统基础菜单配置案例，涵盖了现代管理系统应该具备的核心功能模块。这个基础菜单可以作为新项目的起点，根据具体业务需求进行调整和扩展。

## 🏗️ 系统基础架构

### 核心功能模块
- **工作台** - 数据概览和快捷操作
- **用户管理** - 用户、角色、权限管理
- **系统管理** - 基础配置和系统维护
- **内容管理** - 信息发布和内容维护
- **日志审计** - 操作记录和安全审计
- **帮助支持** - 文档和技术支持

## 🎯 完整基础菜单配置

```typescript
// frontend/src/components/layout/data/system-base-menu.ts
import {
  // 工作台相关
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  Calendar,
  Clock,
  
  // 用户管理相关
  Users,
  UserCog,
  Shield,
  UserCheck,
  UserPlus,
  UserX,
  
  // 系统管理相关
  Settings,
  Database,
  Server,
  Monitor,
  Wifi,
  HardDrive,
  
  // 内容管理相关
  FileText,
  Image,
  Folder,
  Upload,
  Download,
  
  // 消息通知相关
  Bell,
  Mail,
  MessageSquare,
  Send,
  
  // 日志审计相关
  Activity,
  Eye,
  AlertTriangle,
  FileSearch,
  
  // 帮助支持相关
  HelpCircle,
  Book,
  Phone,
  MessageCircle,
  
  // 个人设置相关
  User,
  Lock,
  Palette,
  Globe,
  
  // 通用图标
  Home,
  Search,
  Plus,
  Edit,
  Trash2,
  RefreshCw,
} from 'lucide-react'

export const systemBaseMenu: SidebarData = {
  user: {
    name: '系统管理员',
    email: 'admin@system.com',
    avatar: '/avatars/admin.jpg',
  },
  
  teams: [
    {
      name: '管理系统',
      logo: LayoutDashboard,
      plan: '企业版',
    },
  ],
  
  navGroups: [
    // ==================== 工作台模块 ====================
    {
      title: '工作台',
      items: [
        {
          title: '仪表盘',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: '数据统计',
          url: '/analytics',
          icon: BarChart3,
        },
        {
          title: '实时监控',
          url: '/monitoring',
          icon: Activity,
        },
        {
          title: '待办事项',
          url: '/todos',
          icon: Clock,
          badge: '5',
        },
        {
          title: '日程安排',
          url: '/calendar',
          icon: Calendar,
        },
      ],
    },

    // ==================== 用户管理模块 ====================
    {
      title: '用户管理',
      items: [
        {
          title: '用户管理',
          icon: Users,
          items: [
            {
              title: '用户列表',
              url: '/users',
              icon: Users,
            },
            {
              title: '添加用户',
              url: '/users/create',
              icon: UserPlus,
            },
            {
              title: '用户审核',
              url: '/users/review',
              icon: UserCheck,
              badge: '3',
            },
            {
              title: '禁用用户',
              url: '/users/disabled',
              icon: UserX,
            },
          ],
        },
        {
          title: '角色权限',
          icon: Shield,
          items: [
            {
              title: '角色管理',
              url: '/roles',
              icon: UserCog,
            },
            {
              title: '权限配置',
              url: '/permissions',
              icon: Shield,
            },
            {
              title: '部门管理',
              url: '/departments',
              icon: Users,
            },
          ],
        },
      ],
    },

    // ==================== 内容管理模块 ====================
    {
      title: '内容管理',
      items: [
        {
          title: '文章管理',
          icon: FileText,
          items: [
            {
              title: '文章列表',
              url: '/articles',
              icon: FileText,
            },
            {
              title: '发布文章',
              url: '/articles/create',
              icon: Edit,
            },
            {
              title: '草稿箱',
              url: '/articles/drafts',
              icon: FileText,
              badge: '2',
            },
            {
              title: '分类管理',
              url: '/categories',
              icon: Folder,
            },
          ],
        },
        {
          title: '媒体管理',
          icon: Image,
          items: [
            {
              title: '媒体库',
              url: '/media',
              icon: Image,
            },
            {
              title: '文件上传',
              url: '/upload',
              icon: Upload,
            },
            {
              title: '文件管理',
              url: '/files',
              icon: Folder,
            },
          ],
        },
        {
          title: '页面管理',
          url: '/pages',
          icon: FileText,
        },
      ],
    },

    // ==================== 消息通知模块 ====================
    {
      title: '消息中心',
      items: [
        {
          title: '通知管理',
          icon: Bell,
          items: [
            {
              title: '系统通知',
              url: '/notifications/system',
              icon: Bell,
              badge: '8',
            },
            {
              title: '用户消息',
              url: '/notifications/user',
              icon: MessageSquare,
              badge: '12',
            },
            {
              title: '发送通知',
              url: '/notifications/send',
              icon: Send,
            },
          ],
        },
        {
          title: '邮件管理',
          icon: Mail,
          items: [
            {
              title: '邮件列表',
              url: '/emails',
              icon: Mail,
            },
            {
              title: '邮件模板',
              url: '/email-templates',
              icon: FileText,
            },
            {
              title: '发送记录',
              url: '/email-logs',
              icon: Activity,
            },
          ],
        },
      ],
    },

    // ==================== 系统管理模块 ====================
    {
      title: '系统管理',
      items: [
        {
          title: '系统配置',
          icon: Settings,
          items: [
            {
              title: '基础设置',
              url: '/system/basic',
              icon: Settings,
            },
            {
              title: '安全设置',
              url: '/system/security',
              icon: Lock,
            },
            {
              title: '邮件配置',
              url: '/system/email',
              icon: Mail,
            },
            {
              title: '存储配置',
              url: '/system/storage',
              icon: HardDrive,
            },
          ],
        },
        {
          title: '系统监控',
          icon: Monitor,
          items: [
            {
              title: '服务状态',
              url: '/system/services',
              icon: Server,
            },
            {
              title: '性能监控',
              url: '/system/performance',
              icon: TrendingUp,
            },
            {
              title: '网络状态',
              url: '/system/network',
              icon: Wifi,
            },
            {
              title: '存储空间',
              url: '/system/disk',
              icon: HardDrive,
            },
          ],
        },
        {
          title: '数据管理',
          icon: Database,
          items: [
            {
              title: '数据备份',
              url: '/system/backup',
              icon: Download,
            },
            {
              title: '数据恢复',
              url: '/system/restore',
              icon: RefreshCw,
            },
            {
              title: '数据清理',
              url: '/system/cleanup',
              icon: Trash2,
            },
          ],
        },
      ],
    },

    // ==================== 日志审计模块 ====================
    {
      title: '日志审计',
      items: [
        {
          title: '操作日志',
          url: '/logs/operations',
          icon: Activity,
        },
        {
          title: '登录日志',
          url: '/logs/login',
          icon: Eye,
        },
        {
          title: '错误日志',
          url: '/logs/errors',
          icon: AlertTriangle,
          badge: '2',
        },
        {
          title: '审计报告',
          url: '/audit/reports',
          icon: FileSearch,
        },
      ],
    },

    // ==================== 个人设置模块 ====================
    {
      title: '个人设置',
      items: [
        {
          title: '个人资料',
          url: '/profile',
          icon: User,
        },
        {
          title: '账户安全',
          url: '/security',
          icon: Lock,
        },
        {
          title: '外观设置',
          url: '/appearance',
          icon: Palette,
        },
        {
          title: '语言设置',
          url: '/language',
          icon: Globe,
        },
      ],
    },

    // ==================== 帮助支持模块 ====================
    {
      title: '帮助支持',
      items: [
        {
          title: '使用文档',
          url: '/help/docs',
          icon: Book,
        },
        {
          title: '常见问题',
          url: '/help/faq',
          icon: HelpCircle,
        },
        {
          title: '在线客服',
          url: '/help/chat',
          icon: MessageCircle,
        },
        {
          title: '技术支持',
          url: '/help/support',
          icon: Phone,
        },
      ],
    },
  ],
}
```

## 📊 功能模块详解

### 1. 工作台模块 (Dashboard)
**核心功能**：
- **仪表盘** - 系统概览、关键指标展示
- **数据统计** - 各类业务数据的图表分析
- **实时监控** - 系统运行状态实时监控
- **待办事项** - 个人和团队任务管理
- **日程安排** - 会议、任务、提醒管理

**适用场景**：所有用户的工作入口，提供快速概览和操作入口

### 2. 用户管理模块 (User Management)
**核心功能**：
- **用户管理** - 用户增删改查、状态管理
- **角色权限** - 基于角色的访问控制(RBAC)
- **部门管理** - 组织架构管理

**权限控制**：
```typescript
// 示例：基于角色的菜单显示
const userManagementItems = userRole === 'admin' ? [
  // 完整的用户管理菜单
] : userRole === 'hr' ? [
  // HR相关的用户管理菜单
] : [
  // 普通用户只能看到个人相关
]
```

### 3. 内容管理模块 (Content Management)
**核心功能**：
- **文章管理** - 内容发布、编辑、审核流程
- **媒体管理** - 图片、视频、文件管理
- **页面管理** - 静态页面和模板管理

**工作流程**：
```
创建内容 → 编辑完善 → 提交审核 → 发布上线 → 数据统计
```

### 4. 消息通知模块 (Notification Center)
**核心功能**：
- **通知管理** - 站内消息、推送通知
- **邮件管理** - 邮件发送、模板管理
- **消息统计** - 发送成功率、用户阅读率

**消息类型**：
- 系统通知（维护、更新等）
- 业务通知（订单、审批等）
- 营销消息（活动、推广等）

### 5. 系统管理模块 (System Administration)
**核心功能**：
- **系统配置** - 基础参数、安全策略配置
- **系统监控** - 服务器性能、网络状态监控
- **数据管理** - 备份恢复、数据清理

**监控指标**：
- CPU、内存、磁盘使用率
- 网络流量、响应时间
- 数据库连接数、查询性能

### 6. 日志审计模块 (Audit & Logging)
**核心功能**：
- **操作日志** - 用户操作记录
- **登录日志** - 登录行为分析
- **错误日志** - 系统异常记录
- **审计报告** - 合规性报告生成

**安全价值**：
- 问题追踪和定位
- 安全事件分析
- 合规性审计

### 7. 个人设置模块 (Personal Settings)
**核心功能**：
- **个人资料** - 基本信息管理
- **账户安全** - 密码、二次验证
- **外观设置** - 主题、布局偏好
- **语言设置** - 多语言支持

### 8. 帮助支持模块 (Help & Support)
**核心功能**：
- **使用文档** - 功能说明、操作指南
- **常见问题** - FAQ自助服务
- **在线客服** - 实时沟通支持
- **技术支持** - 工单系统

## 🎯 不同角色的菜单配置

### 超级管理员 (Super Admin)
```typescript
// 拥有所有模块的完整权限
const superAdminMenu = {
  navGroups: [
    workspaceGroup,      // 工作台
    userManagementGroup, // 用户管理 - 完整权限
    contentManagementGroup, // 内容管理 - 完整权限
    notificationGroup,   // 消息中心 - 完整权限
    systemManagementGroup, // 系统管理 - 完整权限
    auditGroup,         // 日志审计 - 完整权限
    personalGroup,      // 个人设置
    helpGroup,          // 帮助支持
  ]
}
```

### 系统管理员 (System Admin)
```typescript
// 系统管理和用户管理权限
const systemAdminMenu = {
  navGroups: [
    workspaceGroup,      // 工作台
    userManagementGroup, // 用户管理 - 部分权限
    systemManagementGroup, // 系统管理 - 完整权限
    auditGroup,         // 日志审计 - 查看权限
    personalGroup,      // 个人设置
    helpGroup,          // 帮助支持
  ]
}
```

### 内容管理员 (Content Manager)
```typescript
// 内容管理和消息管理权限
const contentManagerMenu = {
  navGroups: [
    workspaceGroup,        // 工作台
    contentManagementGroup, // 内容管理 - 完整权限
    notificationGroup,     // 消息中心 - 部分权限
    personalGroup,         // 个人设置
    helpGroup,            // 帮助支持
  ]
}
```

### 普通用户 (Regular User)
```typescript
// 基础功能权限
const regularUserMenu = {
  navGroups: [
    {
      title: '工作台',
      items: [
        { title: '仪表盘', url: '/', icon: LayoutDashboard },
        { title: '我的任务', url: '/my-tasks', icon: Clock },
        { title: '我的消息', url: '/my-messages', icon: Bell, badge: '3' },
      ]
    },
    personalGroup,  // 个人设置
    helpGroup,     // 帮助支持
  ]
}
```

## 🔧 实施建议

### 1. 渐进式实施
```typescript
// 第一阶段：核心功能
const phase1Menu = [
  workspaceGroup,    // 工作台
  userManagementGroup, // 用户管理
  personalGroup,     // 个人设置
]

// 第二阶段：业务功能
const phase2Menu = [
  ...phase1Menu,
  contentManagementGroup, // 内容管理
  notificationGroup,      // 消息中心
]

// 第三阶段：完整功能
const phase3Menu = [
  ...phase2Menu,
  systemManagementGroup, // 系统管理
  auditGroup,           // 日志审计
  helpGroup,            // 帮助支持
]
```

### 2. 权限控制实现
```typescript
// utils/menu-builder.ts
export function buildMenuByRole(userRole: string, permissions: string[]) {
  const menuBuilder = new MenuBuilder()
  
  // 基础模块（所有用户）
  menuBuilder.addGroup(workspaceGroup)
  menuBuilder.addGroup(personalGroup)
  menuBuilder.addGroup(helpGroup)
  
  // 根据角色添加模块
  if (permissions.includes('user:manage')) {
    menuBuilder.addGroup(userManagementGroup)
  }
  
  if (permissions.includes('content:manage')) {
    menuBuilder.addGroup(contentManagementGroup)
  }
  
  if (permissions.includes('system:manage')) {
    menuBuilder.addGroup(systemManagementGroup)
  }
  
  if (permissions.includes('audit:view')) {
    menuBuilder.addGroup(auditGroup)
  }
  
  return menuBuilder.build()
}
```

### 3. 动态徽章更新
```typescript
// hooks/useMenuBadges.ts
export function useMenuBadges() {
  const [badges, setBadges] = useState({
    todos: 0,
    notifications: 0,
    userReviews: 0,
    errors: 0,
  })
  
  useEffect(() => {
    // 定期更新徽章数据
    const interval = setInterval(async () => {
      const data = await fetchBadgeData()
      setBadges(data)
    }, 30000) // 30秒更新一次
    
    return () => clearInterval(interval)
  }, [])
  
  return badges
}
```

## 📈 扩展建议

### 业务特定模块
根据具体业务需求，可以添加：

**电商系统**：
- 商品管理
- 订单管理
- 库存管理
- 营销工具

**教育系统**：
- 课程管理
- 学员管理
- 考试系统
- 成绩统计

**医疗系统**：
- 患者管理
- 病历系统
- 预约挂号
- 医疗设备

### 高级功能
- **多租户支持** - 不同租户的菜单隔离
- **个性化定制** - 用户自定义菜单布局
- **快捷方式** - 常用功能的快速访问
- **搜索功能** - 全局菜单搜索

## 🎯 总结

这个系统基础菜单案例提供了：

1. **完整的功能覆盖** - 涵盖现代管理系统的核心模块
2. **清晰的权限分级** - 支持不同角色的差异化访问
3. **良好的扩展性** - 便于根据业务需求进行定制
4. **实用的实施指导** - 提供渐进式实施建议

可以将此作为新项目的起点，根据具体业务场景进行调整和扩展。
