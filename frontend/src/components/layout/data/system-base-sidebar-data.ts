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
  Edit,
  Trash2,
  RefreshCw,
  Command,
} from 'lucide-react'
import { type SidebarData } from '../types'

/**
 * 系统基础菜单配置
 * 包含现代管理系统应该具备的核心功能模块
 */
export const systemBaseSidebarData: SidebarData = {
  user: {
    name: '系统管理员',
    email: 'admin@system.com',
    avatar: '/avatars/admin.jpg',
  },
  
  teams: [
    {
      name: '管理系统',
      logo: Command,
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

/**
 * 根据用户角色生成菜单数据
 * @param userRole 用户角色
 * @param permissions 用户权限列表
 * @returns 过滤后的菜单数据
 */
export function generateMenuByRole(
  userRole: 'admin' | 'manager' | 'editor' | 'user'
): SidebarData {
  const baseData = { ...systemBaseSidebarData }
  
  switch (userRole) {
    case 'admin':
      // 管理员拥有所有权限
      return baseData
      
    case 'manager':
      // 管理者权限：工作台 + 用户管理 + 内容管理 + 消息中心 + 个人设置 + 帮助支持
      baseData.navGroups = baseData.navGroups.filter(group => 
        ['工作台', '用户管理', '内容管理', '消息中心', '个人设置', '帮助支持'].includes(group.title)
      )
      return baseData
      
    case 'editor':
      // 编辑者权限：工作台 + 内容管理 + 消息中心 + 个人设置 + 帮助支持
      baseData.navGroups = baseData.navGroups.filter(group => 
        ['工作台', '内容管理', '消息中心', '个人设置', '帮助支持'].includes(group.title)
      )
      return baseData
      
    case 'user':
      // 普通用户权限：基础工作台 + 个人设置 + 帮助支持
      baseData.navGroups = [
        {
          title: '工作台',
          items: [
            {
              title: '仪表盘',
              url: '/',
              icon: LayoutDashboard,
            },
            {
              title: '我的任务',
              url: '/my-tasks',
              icon: Clock,
              badge: '3',
            },
            {
              title: '我的消息',
              url: '/my-messages',
              icon: Bell,
              badge: '5',
            },
          ],
        },
        ...baseData.navGroups.filter(group => 
          ['个人设置', '帮助支持'].includes(group.title)
        )
      ]
      return baseData
      
    default:
      return baseData
  }
}

/**
 * 简化版菜单配置（适合小型项目）
 */
export const simplifiedSidebarData: SidebarData = {
  user: {
    name: '用户',
    email: 'user@example.com',
    avatar: '/avatars/user.jpg',
  },
  
  teams: [
    {
      name: '我的应用',
      logo: Command,
      plan: '标准版',
    },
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
          title: '内容管理',
          url: '/content',
          icon: FileText,
        },
        {
          title: '设置',
          icon: Settings,
          items: [
            {
              title: '基础设置',
              url: '/settings/basic',
              icon: Settings,
            },
            {
              title: '个人资料',
              url: '/settings/profile',
              icon: User,
            },
          ],
        },
      ],
    },
    {
      title: '其他',
      items: [
        {
          title: '帮助中心',
          url: '/help',
          icon: HelpCircle,
        },
      ],
    },
  ],
}
