# Shadcn Admin 菜单配置示例

## 📋 目录
- [基础菜单配置](#基础菜单配置)
- [高级菜单配置](#高级菜单配置)
- [动态菜单示例](#动态菜单示例)
- [主题集成示例](#主题集成示例)
- [实际应用场景](#实际应用场景)

## 基础菜单配置

### 1. 简单的单级菜单

```typescript
// frontend/src/components/layout/data/sidebar-data.ts
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  BarChart3 
} from 'lucide-react'

export const basicMenuConfig: SidebarData = {
  user: {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '/avatars/john.jpg',
  },
  teams: [
    {
      name: 'My Company',
      logo: Command,
      plan: 'Professional',
    }
  ],
  navGroups: [
    {
      title: '主要功能',
      items: [
        {
          title: '仪表盘',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: '用户管理',
          url: '/users',
          icon: Users,
        },
        {
          title: '产品管理',
          url: '/products',
          icon: Package,
        },
        {
          title: '数据分析',
          url: '/analytics',
          icon: BarChart3,
        },
      ],
    },
  ],
}
```

### 2. 带徽章的菜单

```typescript
{
  title: '消息中心',
  items: [
    {
      title: '收件箱',
      url: '/messages/inbox',
      icon: Inbox,
      badge: '12', // 显示未读消息数
    },
    {
      title: '通知',
      url: '/notifications',
      icon: Bell,
      badge: 'New', // 显示新消息提示
    },
    {
      title: '系统公告',
      url: '/announcements',
      icon: Megaphone,
      badge: '3',
    },
  ],
}
```

## 高级菜单配置

### 1. 多层级嵌套菜单

```typescript
{
  title: '系统管理',
  items: [
    {
      title: '用户管理',
      icon: Users,
      items: [
        {
          title: '用户列表',
          url: '/admin/users',
          icon: UserCheck,
        },
        {
          title: '角色管理',
          url: '/admin/roles',
          icon: UserCog,
        },
        {
          title: '权限设置',
          url: '/admin/permissions',
          icon: Shield,
        },
      ],
    },
    {
      title: '系统设置',
      icon: Settings,
      items: [
        {
          title: '基础配置',
          url: '/admin/config/basic',
          icon: Sliders,
        },
        {
          title: '邮件设置',
          url: '/admin/config/email',
          icon: Mail,
        },
        {
          title: '安全设置',
          url: '/admin/config/security',
          icon: Lock,
        },
      ],
    },
  ],
}
```

### 2. 条件显示菜单

```typescript
// 基于用户角色的菜单配置
function createRoleBasedMenu(userRole: string): NavGroup[] {
  const baseMenus: NavGroup[] = [
    {
      title: '基础功能',
      items: [
        {
          title: '仪表盘',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: '我的任务',
          url: '/my-tasks',
          icon: CheckSquare,
        },
      ],
    },
  ]

  // 管理员专用菜单
  if (userRole === 'admin') {
    baseMenus.push({
      title: '管理功能',
      items: [
        {
          title: '用户管理',
          url: '/admin/users',
          icon: Users,
        },
        {
          title: '系统监控',
          url: '/admin/monitoring',
          icon: Activity,
        },
        {
          title: '日志查看',
          url: '/admin/logs',
          icon: FileText,
        },
      ],
    })
  }

  // 编辑者菜单
  if (['admin', 'editor'].includes(userRole)) {
    baseMenus.push({
      title: '内容管理',
      items: [
        {
          title: '文章管理',
          url: '/content/articles',
          icon: Edit,
        },
        {
          title: '媒体库',
          url: '/content/media',
          icon: Image,
        },
      ],
    })
  }

  return baseMenus
}
```

## 动态菜单示例

### 1. 基于权限的动态菜单

```typescript
// utils/menu-permissions.ts
interface Permission {
  resource: string
  action: string
}

interface UserPermissions {
  permissions: Permission[]
  role: string
}

export function generateMenuByPermissions(
  userPermissions: UserPermissions
): NavGroup[] {
  const menuGroups: NavGroup[] = []

  // 检查权限的辅助函数
  const hasPermission = (resource: string, action: string) => {
    return userPermissions.permissions.some(
      p => p.resource === resource && p.action === action
    )
  }

  // 基础菜单（所有用户都可见）
  menuGroups.push({
    title: '工作台',
    items: [
      {
        title: '仪表盘',
        url: '/',
        icon: LayoutDashboard,
      },
      {
        title: '个人中心',
        url: '/profile',
        icon: User,
      },
    ],
  })

  // 用户管理菜单
  const userMenuItems = []
  if (hasPermission('users', 'read')) {
    userMenuItems.push({
      title: '用户列表',
      url: '/users',
      icon: Users,
    })
  }
  if (hasPermission('users', 'write')) {
    userMenuItems.push({
      title: '添加用户',
      url: '/users/create',
      icon: UserPlus,
    })
  }

  if (userMenuItems.length > 0) {
    menuGroups.push({
      title: '用户管理',
      items: userMenuItems,
    })
  }

  // 系统管理菜单（仅管理员）
  if (userPermissions.role === 'admin') {
    menuGroups.push({
      title: '系统管理',
      items: [
        {
          title: '系统设置',
          icon: Settings,
          items: [
            {
              title: '基础配置',
              url: '/admin/settings/basic',
              icon: Sliders,
            },
            {
              title: '安全设置',
              url: '/admin/settings/security',
              icon: Shield,
            },
          ],
        },
        {
          title: '系统监控',
          url: '/admin/monitoring',
          icon: Activity,
        },
      ],
    })
  }

  return menuGroups
}
```

### 2. 异步加载菜单

```typescript
// hooks/useAsyncMenu.ts
import { useState, useEffect } from 'react'
import { SidebarData } from '@/components/layout/types'

interface AsyncMenuHook {
  menuData: SidebarData | null
  loading: boolean
  error: string | null
}

export function useAsyncMenu(): AsyncMenuHook {
  const [menuData, setMenuData] = useState<SidebarData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadMenuData() {
      try {
        setLoading(true)
        
        // 从API获取用户信息和权限
        const [userResponse, permissionsResponse] = await Promise.all([
          fetch('/api/user/profile'),
          fetch('/api/user/permissions'),
        ])

        const user = await userResponse.json()
        const permissions = await permissionsResponse.json()

        // 生成菜单数据
        const dynamicMenuData: SidebarData = {
          user: {
            name: user.name,
            email: user.email,
            avatar: user.avatar,
          },
          teams: user.teams || [],
          navGroups: generateMenuByPermissions({
            permissions: permissions.data,
            role: user.role,
          }),
        }

        setMenuData(dynamicMenuData)
      } catch (err) {
        setError(err instanceof Error ? err.message : '加载菜单失败')
      } finally {
        setLoading(false)
      }
    }

    loadMenuData()
  }, [])

  return { menuData, loading, error }
}

// 在 AppSidebar 中使用
export function AppSidebar() {
  const { menuData, loading, error } = useAsyncMenu()
  const { collapsible, variant } = useLayout()

  if (loading) {
    return <SidebarSkeleton />
  }

  if (error || !menuData) {
    return <SidebarError error={error} />
  }

  return (
    <Sidebar collapsible={collapsible} variant={variant}>
      <SidebarHeader>
        <TeamSwitcher teams={menuData.teams} />
      </SidebarHeader>
      <SidebarContent>
        {menuData.navGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={menuData.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
```

## 主题集成示例

### 1. 主题感知的菜单图标

```typescript
// components/ThemeAwareIcon.tsx
import { useTheme } from '@/context/theme-provider'

interface ThemeAwareIconProps {
  lightIcon: React.ElementType
  darkIcon: React.ElementType
  coloredIcon?: React.ElementType
  className?: string
}

export function ThemeAwareIcon({
  lightIcon: LightIcon,
  darkIcon: DarkIcon,
  coloredIcon: ColoredIcon,
  className,
}: ThemeAwareIconProps) {
  const { resolvedTheme } = useTheme()

  // 如果是彩色主题且有彩色图标，优先使用彩色图标
  if (ColoredIcon && !['light', 'dark'].includes(resolvedTheme)) {
    return <ColoredIcon className={className} />
  }

  // 根据主题选择图标
  const IconComponent = resolvedTheme === 'dark' ? DarkIcon : LightIcon
  return <IconComponent className={className} />
}

// 在菜单配置中使用
{
  title: '主题设置',
  url: '/settings/theme',
  icon: (props: any) => (
    <ThemeAwareIcon
      lightIcon={Sun}
      darkIcon={Moon}
      coloredIcon={Palette}
      {...props}
    />
  ),
}
```

### 2. 主题相关的菜单项

```typescript
// 根据当前主题显示不同的菜单项
function getThemeRelatedMenuItems(currentTheme: string): NavItem[] {
  const baseItems = [
    {
      title: '外观设置',
      url: '/settings/appearance',
      icon: Palette,
    },
  ]

  // 如果是彩色主题，显示颜色定制选项
  if (!['light', 'dark', 'system'].includes(currentTheme)) {
    baseItems.push({
      title: '颜色定制',
      url: '/settings/color-customization',
      icon: Paintbrush,
    })
  }

  return baseItems
}
```

## 实际应用场景

### 1. 电商管理系统菜单

```typescript
export const ecommerceMenuConfig: SidebarData = {
  user: {
    name: '店铺管理员',
    email: 'admin@shop.com',
    avatar: '/avatars/admin.jpg',
  },
  teams: [
    {
      name: '我的店铺',
      logo: Store,
      plan: '专业版',
    }
  ],
  navGroups: [
    {
      title: '经营概况',
      items: [
        {
          title: '数据概览',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: '销售报表',
          url: '/reports/sales',
          icon: TrendingUp,
        },
      ],
    },
    {
      title: '商品管理',
      items: [
        {
          title: '商品列表',
          url: '/products',
          icon: Package,
        },
        {
          title: '分类管理',
          url: '/categories',
          icon: FolderTree,
        },
        {
          title: '库存管理',
          url: '/inventory',
          icon: Warehouse,
          badge: '低库存',
        },
      ],
    },
    {
      title: '订单管理',
      items: [
        {
          title: '订单列表',
          url: '/orders',
          icon: ShoppingCart,
          badge: '5', // 待处理订单数
        },
        {
          title: '退款管理',
          url: '/refunds',
          icon: RotateCcw,
        },
      ],
    },
    {
      title: '客户管理',
      items: [
        {
          title: '客户列表',
          url: '/customers',
          icon: Users,
        },
        {
          title: '客服消息',
          url: '/customer-service',
          icon: MessageCircle,
          badge: '3',
        },
      ],
    },
    {
      title: '营销工具',
      items: [
        {
          title: '优惠券',
          url: '/coupons',
          icon: Ticket,
        },
        {
          title: '活动管理',
          url: '/promotions',
          icon: Megaphone,
        },
      ],
    },
    {
      title: '系统设置',
      items: [
        {
          title: '店铺设置',
          icon: Settings,
          items: [
            {
              title: '基本信息',
              url: '/settings/basic',
              icon: Info,
            },
            {
              title: '支付设置',
              url: '/settings/payment',
              icon: CreditCard,
            },
            {
              title: '物流设置',
              url: '/settings/shipping',
              icon: Truck,
            },
          ],
        },
      ],
    },
  ],
}
```

### 2. 项目管理系统菜单

```typescript
export const projectMenuConfig: SidebarData = {
  user: {
    name: '项目经理',
    email: 'pm@company.com',
    avatar: '/avatars/pm.jpg',
  },
  teams: [
    {
      name: '开发团队',
      logo: Code,
      plan: '企业版',
    }
  ],
  navGroups: [
    {
      title: '项目概览',
      items: [
        {
          title: '工作台',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: '项目列表',
          url: '/projects',
          icon: FolderOpen,
        },
      ],
    },
    {
      title: '任务管理',
      items: [
        {
          title: '我的任务',
          url: '/tasks/my',
          icon: CheckSquare,
          badge: '8',
        },
        {
          title: '团队任务',
          url: '/tasks/team',
          icon: Users,
        },
        {
          title: '甘特图',
          url: '/gantt',
          icon: BarChart3,
        },
      ],
    },
    {
      title: '协作工具',
      items: [
        {
          title: '团队讨论',
          url: '/discussions',
          icon: MessageSquare,
          badge: '2',
        },
        {
          title: '文档管理',
          url: '/documents',
          icon: FileText,
        },
        {
          title: '文件共享',
          url: '/files',
          icon: FolderOpen,
        },
      ],
    },
    {
      title: '报表分析',
      items: [
        {
          title: '进度报告',
          url: '/reports/progress',
          icon: TrendingUp,
        },
        {
          title: '时间统计',
          url: '/reports/time',
          icon: Clock,
        },
        {
          title: '团队效率',
          url: '/reports/efficiency',
          icon: Zap,
        },
      ],
    },
  ],
}
```

### 3. 内容管理系统菜单

```typescript
export const cmsMenuConfig: SidebarData = {
  user: {
    name: '内容编辑',
    email: 'editor@cms.com',
    avatar: '/avatars/editor.jpg',
  },
  teams: [
    {
      name: '编辑部',
      logo: Edit,
      plan: '内容版',
    }
  ],
  navGroups: [
    {
      title: '内容管理',
      items: [
        {
          title: '仪表盘',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: '文章管理',
          icon: FileText,
          items: [
            {
              title: '所有文章',
              url: '/articles',
              icon: List,
            },
            {
              title: '草稿箱',
              url: '/articles/drafts',
              icon: Edit,
              badge: '3',
            },
            {
              title: '已发布',
              url: '/articles/published',
              icon: CheckCircle,
            },
            {
              title: '回收站',
              url: '/articles/trash',
              icon: Trash,
            },
          ],
        },
        {
          title: '页面管理',
          url: '/pages',
          icon: Layout,
        },
        {
          title: '分类标签',
          icon: Tag,
          items: [
            {
              title: '分类管理',
              url: '/categories',
              icon: FolderTree,
            },
            {
              title: '标签管理',
              url: '/tags',
              icon: Hash,
            },
          ],
        },
      ],
    },
    {
      title: '媒体资源',
      items: [
        {
          title: '媒体库',
          url: '/media',
          icon: Image,
        },
        {
          title: '文件管理',
          url: '/files',
          icon: Folder,
        },
      ],
    },
    {
      title: '用户互动',
      items: [
        {
          title: '评论管理',
          url: '/comments',
          icon: MessageCircle,
          badge: '12',
        },
        {
          title: '用户反馈',
          url: '/feedback',
          icon: MessageSquare,
        },
      ],
    },
    {
      title: '系统工具',
      items: [
        {
          title: 'SEO设置',
          url: '/seo',
          icon: Search,
        },
        {
          title: '网站统计',
          url: '/analytics',
          icon: BarChart3,
        },
        {
          title: '备份恢复',
          url: '/backup',
          icon: Database,
        },
      ],
    },
  ],
}
```

## 使用建议

1. **选择合适的菜单结构**：根据应用类型选择对应的菜单配置模板
2. **保持菜单层级简洁**：避免超过3层嵌套
3. **合理使用徽章**：仅在需要用户关注时使用
4. **图标保持一致**：使用统一的图标库和风格
5. **考虑响应式设计**：确保在移动端也能良好显示
6. **定期优化菜单**：根据用户使用习惯调整菜单结构

---

这些示例涵盖了不同应用场景下的菜单配置方法，可以根据实际需求进行调整和扩展。
