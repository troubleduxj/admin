# 数据库表设计文档

## 📋 概述

本目录包含Shadcn Admin系统的所有数据库表设计文档。每个表都有独立的.md文档，详细描述了表结构、字段说明、索引设计、业务规则和使用示例。

## 📚 表设计文档目录

### 🔐 认证授权模块 (auth_*)

| 表名 | 文档 | 说明 | 状态 |
|------|------|------|------|
| `auth_users` | [auth_users.md](./auth_users.md) | 用户基础信息表，存储用户认证和基本资料 | ✅ 完成 |
| `auth_roles` | [auth_roles.md](./auth_roles.md) | 角色定义表，支持层级角色和权限继承 | ✅ 完成 |
| `auth_permissions` | [auth_permissions.md](./auth_permissions.md) | 权限定义表，细粒度权限控制 | ✅ 完成 |
| `auth_user_roles` | [auth_user_roles.md](./auth_user_roles.md) | 用户角色关联表，支持有效期和审批 | ✅ 完成 |

### ⚙️ 系统管理模块 (sys_*)

| 表名 | 文档 | 说明 | 状态 |
|------|------|------|------|
| `sys_configs` | [sys_configs.md](./sys_configs.md) | 系统配置表，动态配置管理 | ✅ 完成 |
| `sys_logs` | [sys_logs.md](./sys_logs.md) | 系统日志表，操作审计和安全监控 | ✅ 完成 |
| `sys_menus` | [sys_menus.md](./sys_menus.md) | 系统菜单表，动态菜单和权限控制 | ✅ 完成 |
| `sys_notifications` | [sys_notifications.md](./sys_notifications.md) | 系统通知表，消息推送和状态跟踪 | ✅ 完成 |

### 📝 内容管理模块 (cms_*)

| 表名 | 文档 | 说明 | 状态 |
|------|------|------|------|
| `cms_articles` | [cms_articles.md](./cms_articles.md) | 文章内容表，支持富文本和版本控制 | 🚧 规划中 |
| `cms_categories` | [cms_categories.md](./cms_categories.md) | 内容分类表，树形分类结构 | 🚧 规划中 |
| `cms_media` | [cms_media.md](./cms_media.md) | 媒体文件表，文件上传和管理 | 🚧 规划中 |

### 📊 业务功能模块

| 表名 | 文档 | 说明 | 状态 |
|------|------|------|------|
| `dashboard_widgets` | [dashboard_widgets.md](./dashboard_widgets.md) | 仪表盘组件表，可配置的仪表盘 | 🚧 规划中 |
| `monitoring_metrics` | [monitoring_metrics.md](./monitoring_metrics.md) | 监控指标表，系统性能监控 | 🚧 规划中 |

## 🎯 设计原则

### 1. 命名规范
- **表名**：使用模块前缀 + 下划线 + 复数名词，如 `auth_users`、`sys_configs`
- **字段名**：小写字母 + 下划线，描述性命名，如 `created_at`、`user_id`
- **索引名**：统一前缀，如 `idx_`（普通索引）、`uk_`（唯一索引）

### 2. 标准字段
每个表都包含以下标准字段：
```sql
id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
deleted_at TIMESTAMP NULL DEFAULT NULL  -- 软删除
```

### 3. 数据类型规范
- **主键**：`BIGINT UNSIGNED AUTO_INCREMENT`
- **外键**：`BIGINT UNSIGNED`，与主键类型保持一致
- **时间戳**：`TIMESTAMP`，统一使用UTC时间
- **布尔值**：`BOOLEAN`，明确的真假值
- **枚举值**：`ENUM`，预定义的选项值
- **JSON数据**：`JSON`，结构化数据存储

### 4. 索引设计
- **主键索引**：自动创建，性能最优
- **外键索引**：手动创建，提高关联查询性能
- **唯一索引**：保证数据唯一性
- **复合索引**：根据查询模式设计，遵循最左前缀原则

## 🔗 表关系图

### 认证授权模块关系
```
auth_users (1) ←→ (N) auth_user_roles (N) ←→ (1) auth_roles
                                                    ↓ (1)
                                                    ↓ (N)
                                            auth_role_permissions
                                                    ↓ (N)
                                                    ↓ (1)
                                            auth_permissions
```

### 系统管理模块关系
```
auth_users (1) ←→ (N) sys_logs
auth_users (1) ←→ (N) sys_configs (last_modified_by)
auth_users (1) ←→ (N) sys_notifications (sender_id)

sys_menus (1) ←→ (N) sys_menus (parent_id) -- 自关联
sys_notifications (1) ←→ (N) sys_user_notifications (N) ←→ (1) auth_users
```

## 📊 表统计信息

### 按模块统计
| 模块 | 表数量 | 完成状态 | 预计记录数 |
|------|--------|----------|------------|
| 认证授权 | 4 | 100% | 10K - 100K |
| 系统管理 | 4 | 100% | 1K - 1M |
| 内容管理 | 3 | 0% | 10K - 1M |
| 业务功能 | 2 | 0% | 1K - 10M |
| **总计** | **13** | **62%** | **22K - 11.1M** |

### 按状态统计
- ✅ **已完成**：8个表 (62%)
- 🚧 **规划中**：5个表 (38%)
- ❌ **未开始**：0个表 (0%)

## 🛠️ 使用指南

### 1. 阅读表设计文档
每个表的文档包含以下内容：
- **表说明**：表的用途和业务含义
- **表结构**：完整的CREATE TABLE语句
- **字段详细说明**：每个字段的含义和用法
- **索引说明**：索引设计和性能考虑
- **业务规则**：数据验证和业务逻辑
- **常用查询**：典型的查询示例
- **维护建议**：性能优化和维护策略

### 2. 创建数据库表
```bash
# 按模块顺序执行SQL
# 1. 认证授权模块
mysql -u root -p your_database < auth_users.sql
mysql -u root -p your_database < auth_roles.sql
mysql -u root -p your_database < auth_permissions.sql
mysql -u root -p your_database < auth_user_roles.sql

# 2. 系统管理模块
mysql -u root -p your_database < sys_configs.sql
mysql -u root -p your_database < sys_logs.sql
mysql -u root -p your_database < sys_menus.sql
mysql -u root -p your_database < sys_notifications.sql
```

### 3. 初始化数据
```bash
# 执行初始化数据脚本
mysql -u root -p your_database < init_data.sql
```

### 4. 验证表结构
```sql
-- 检查表是否创建成功
SHOW TABLES;

-- 检查表结构
DESCRIBE auth_users;
DESCRIBE sys_configs;

-- 检查索引
SHOW INDEX FROM auth_users;

-- 检查外键约束
SELECT * FROM information_schema.KEY_COLUMN_USAGE 
WHERE TABLE_SCHEMA = 'your_database';
```

## 📈 性能优化建议

### 1. 索引优化
- **查询分析**：使用`EXPLAIN`分析查询计划
- **索引监控**：定期检查索引使用情况
- **复合索引**：根据WHERE条件设计复合索引
- **覆盖索引**：减少回表查询，提高性能

### 2. 分区策略
```sql
-- 日志表按时间分区
ALTER TABLE sys_logs 
PARTITION BY RANGE (YEAR(created_at)) (
    PARTITION p2024 VALUES LESS THAN (2025),
    PARTITION p2025 VALUES LESS THAN (2026)
);
```

### 3. 缓存策略
- **Redis缓存**：缓存热点数据
- **应用缓存**：缓存查询结果
- **CDN缓存**：缓存静态资源

### 4. 查询优化
- **避免SELECT ***：明确指定需要的字段
- **合理使用JOIN**：选择合适的JOIN类型
- **分页优化**：使用游标分页替代OFFSET
- **批量操作**：使用批量插入和更新

## 🔒 安全建议

### 1. 数据安全
- **敏感数据加密**：密码、密钥等敏感信息加密存储
- **数据脱敏**：日志中避免记录敏感信息
- **访问控制**：严格控制数据库访问权限
- **SQL注入防护**：使用参数化查询

### 2. 备份策略
- **定期备份**：每日全量备份，每小时增量备份
- **异地备份**：备份文件存储到不同地理位置
- **恢复测试**：定期测试备份文件的可用性
- **版本控制**：数据库结构变更使用版本控制

### 3. 监控告警
- **性能监控**：监控查询性能和资源使用
- **异常告警**：设置异常操作告警
- **容量监控**：监控存储空间使用情况
- **连接监控**：监控数据库连接数

## 🔄 维护流程

### 1. 表结构变更
1. **需求分析**：明确变更需求和影响范围
2. **设计评审**：团队评审设计方案
3. **测试验证**：在测试环境验证变更
4. **生产部署**：在维护窗口执行变更
5. **文档更新**：更新相关文档

### 2. 数据清理
```sql
-- 定期清理过期数据
DELETE FROM sys_logs WHERE created_at < DATE_SUB(NOW(), INTERVAL 90 DAY);

-- 清理软删除数据
DELETE FROM auth_users WHERE deleted_at < DATE_SUB(NOW(), INTERVAL 1 YEAR);
```

### 3. 性能调优
1. **慢查询分析**：分析慢查询日志
2. **索引优化**：根据查询模式调整索引
3. **配置调优**：优化数据库配置参数
4. **硬件升级**：根据需要升级硬件资源

## 📞 获取帮助

如果在使用过程中遇到问题：
- 📖 查看 [数据库设计标准](../table-design-standards.md)
- 📊 参考 [性能优化指南](../performance-optimization.md)
- 🔄 查看 [迁移规范](../migration-standards.md)
- 💬 联系开发团队获取技术支持

## 📝 更新日志

### v1.0.0 (2024-10-04)
- ✅ 完成认证授权模块4个表的设计
- ✅ 完成系统管理模块4个表的设计
- ✅ 建立完整的表设计文档体系
- ✅ 制定统一的设计规范和命名标准

### 计划中的更新
- 🚧 **v1.1.0**: 完成内容管理模块表设计
- 🚧 **v1.2.0**: 完成业务功能模块表设计
- 🚧 **v1.3.0**: 添加表关系图和ER图
- 🚧 **v1.4.0**: 添加数据字典和API文档

---

**注意**：本文档会随着项目发展持续更新，请关注最新版本。
