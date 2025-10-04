# Shadcn Admin 菜单配置快速入门

## 🚀 5分钟快速上手

### 步骤1：定位配置文件
打开菜单配置文件：
```
frontend/src/components/layout/data/sidebar-data.ts
```

### 步骤2：了解基本结构
```typescript
export const sidebarData: SidebarData = {
  user: { /* 用户信息 */ },
  teams: [ /* 团队列表 */ ],
  navGroups: [ /* 菜单组 */ ],
}
```

### 步骤3：添加你的第一个菜单项
在 `navGroups` 中找到合适的组，添加新菜单：

```typescript
{
  title: '我的新功能',
  url: '/my-feature',
  icon: Star, // 记得导入图标
}
```

### 步骤4：导入所需图标
在文件顶部添加图标导入：
```typescript
import { Star } from 'lucide-react'
```

### 步骤5：保存并查看效果
保存文件后，菜单会自动更新显示。

## 📝 常用操作

### 添加带子菜单的项目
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
      url: '/admin/settings',
      icon: Cog,
    },
  ],
}
```

### 添加徽章提示
```typescript
{
  title: '消息',
  url: '/messages',
  icon: Mail,
  badge: '5', // 显示未读数量
}
```

### 创建新的菜单组
```typescript
{
  title: '我的模块', // 组标题
  items: [
    // 菜单项列表
  ],
}
```

## 🎯 实用技巧

1. **图标选择**：访问 [Lucide Icons](https://lucide.dev/icons/) 查看所有可用图标
2. **URL路径**：确保URL路径与你的路由配置匹配
3. **徽章使用**：适合显示数字、"New"、"Hot" 等提示
4. **菜单排序**：在数组中的位置决定显示顺序

## ⚡ 立即尝试

复制以下代码到你的配置文件中：

```typescript
// 在 navGroups 数组中添加
{
  title: '快速开始',
  items: [
    {
      title: '欢迎页面',
      url: '/welcome',
      icon: Home,
    },
    {
      title: '用户指南',
      url: '/guide',
      icon: BookOpen,
      badge: 'New',
    },
    {
      title: '设置向导',
      icon: Settings,
      items: [
        {
          title: '基础设置',
          url: '/setup/basic',
          icon: Sliders,
        },
        {
          title: '高级配置',
          url: '/setup/advanced',
          icon: Wrench,
        },
      ],
    },
  ],
}
```

记得导入所需图标：
```typescript
import { Home, BookOpen, Settings, Sliders, Wrench } from 'lucide-react'
```

现在你已经掌握了基本的菜单配置方法！🎉
