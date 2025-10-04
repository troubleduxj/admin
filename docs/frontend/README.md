# Shadcn Admin 前端文档

欢迎使用 Shadcn Admin 前端开发文档！这里包含了所有前端开发相关的指南和说明。

## 📚 文档目录

### 🎯 菜单配置
- **[菜单配置指南](./menu-configuration-guide.md)** - 完整的菜单系统配置说明
- **[菜单配置示例](./menu-examples.md)** - 各种实际应用场景的菜单配置示例
- **[系统基础菜单](./system-base-menu.md)** - 现代管理系统应具备的基础功能菜单
- **[菜单切换指南](./menu-switch-guide.md)** - 如何在原有菜单和系统基础菜单间切换
- **[快速入门](./quick-start-menu.md)** - 5分钟快速上手菜单配置

### 🎨 主题系统
- **主题配置指南** - 主题系统的详细配置说明（规划中）
- **自定义主题开发** - 如何开发自定义主题（规划中）

### 🧩 组件开发
- **组件开发规范** - 前端组件开发最佳实践（规划中）
- **UI组件库使用** - Shadcn UI 组件的使用指南（规划中）

### 🔧 开发工具
- **开发环境配置** - 前端开发环境的搭建和配置（规划中）
- **构建和部署** - 项目构建和部署流程（规划中）

## 🚀 快速开始

如果你是第一次使用 Shadcn Admin，建议按以下顺序阅读文档：

1. 📖 **[快速入门](./quick-start-menu.md)** - 了解基本的菜单配置
2. 🏗️ **[系统基础菜单](./system-base-menu.md)** - 了解标准系统应具备的功能模块
3. 📋 **[菜单配置指南](./menu-configuration-guide.md)** - 深入学习菜单系统
4. 💡 **[菜单配置示例](./menu-examples.md)** - 参考实际应用案例

## 📁 项目结构

```
frontend/
├── src/
│   ├── components/          # 组件目录
│   │   ├── layout/         # 布局相关组件
│   │   │   ├── data/       # 菜单数据配置
│   │   │   │   └── sidebar-data.ts  # 主菜单配置文件
│   │   │   ├── types.ts    # 类型定义
│   │   │   ├── app-sidebar.tsx      # 主侧边栏组件
│   │   │   ├── nav-group.tsx        # 导航组组件
│   │   │   └── ...
│   │   └── ui/             # UI基础组件
│   ├── context/            # React Context
│   │   ├── theme-provider.tsx       # 主题上下文
│   │   └── layout-provider.tsx      # 布局上下文
│   ├── features/           # 功能模块
│   ├── styles/             # 样式文件
│   │   ├── index.css       # 主样式文件
│   │   └── theme.css       # 主题样式
│   └── ...
└── docs/                   # 文档目录（本目录）
```

## 🛠️ 开发指南

### 菜单开发
- 所有菜单配置都在 `sidebar-data.ts` 文件中
- 支持多层级菜单、图标、徽章等功能
- 使用 TypeScript 确保类型安全

### 主题开发
- 支持 Light、Dark 和 7种颜色主题
- 使用 CSS 变量和 OKLCH 颜色空间
- 完全响应式设计

### 组件开发
- 基于 Shadcn UI 组件库
- 遵循 React 最佳实践
- 支持 TypeScript

## 🎨 设计系统

### 颜色主题
- **Light** - 浅色主题
- **Dark** - 深色主题
- **Red** - 红色主题
- **Rose** - 玫瑰色主题
- **Orange** - 橙色主题
- **Green** - 绿色主题
- **Blue** - 蓝色主题
- **Yellow** - 黄色主题
- **Violet** - 紫色主题

### 布局选项
- **Sidebar Variant**: `inset` | `floating` | `sidebar`
- **Layout Mode**: `default` | `compact` | `full`
- **Direction**: `ltr` | `rtl`

## 🔗 相关链接

- [Shadcn UI 官方文档](https://ui.shadcn.com/)
- [Lucide Icons 图标库](https://lucide.dev/icons/)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [React Router 文档](https://tanstack.com/router)

## 📝 更新日志

### 2024-10-03
- ✅ 创建菜单配置完整指南
- ✅ 添加多种应用场景示例
- ✅ 完成快速入门教程
- ✅ 集成主题系统支持

### 规划中
- 🔄 主题系统详细文档
- 🔄 组件开发规范
- 🔄 性能优化指南
- 🔄 测试指南

## 🤝 贡献指南

如果你发现文档中有错误或需要改进的地方，欢迎：

1. 提交 Issue 报告问题
2. 提交 Pull Request 改进文档
3. 分享你的使用经验和最佳实践

## 📞 获取帮助

如果在使用过程中遇到问题：

1. 📖 首先查看相关文档
2. 🔍 搜索已有的 Issues
3. 💬 在社区中提问
4. 🐛 提交 Bug 报告

---

**Happy Coding!** 🎉
