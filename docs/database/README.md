# 数据库文档

## 📋 概述

本目录包含项目数据库相关的所有文档和标准，旨在确保数据库设计的一致性、可维护性和性能。

## 📚 文档目录

### 🎯 设计标准
- **[表设计标准](./table-design-standards.md)** - 完整的数据库表设计规范和最佳实践
- **[迁移规范](./migration-standards.md)** - 数据库迁移和版本管理的标准流程
- **[性能优化指南](./performance-optimization.md)** - 数据库性能优化最佳实践和具体方法

### 🚀 即将添加
- **数据库架构设计** - 整体数据库架构设计指南（规划中）
- **备份恢复策略** - 数据库备份和恢复策略（规划中）

## 🎯 核心原则

### 1. 设计原则
- **一致性**：所有表结构遵循统一的命名和设计规范
- **规范化**：合理的范式化设计，避免数据冗余
- **性能优化**：合理的索引设计和字段类型选择
- **可扩展性**：考虑未来业务发展的扩展需求

### 2. 命名规范
- **表名**：使用复数形式，小写字母，下划线分隔
- **字段名**：小写字母，下划线分隔，描述性命名
- **索引名**：统一的前缀和命名模式
- **约束名**：清晰的约束类型标识

### 3. 标准字段
每个表都应包含的标准字段：
```sql
id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
deleted_at TIMESTAMP NULL DEFAULT NULL  -- 软删除
```

## 🛠️ 使用指南

### 新建表时
1. 参考 [表设计标准](./table-design-standards.md)
2. 使用标准的字段模板
3. 添加必要的索引和约束
4. 编写完整的表注释和字段注释
5. 更新数据字典文档

### 修改表时
1. 遵循向后兼容原则
2. 使用数据库迁移脚本
3. 更新相关文档
4. 进行充分的测试

### 代码审查时
1. 检查命名规范是否符合标准
2. 验证索引设计是否合理
3. 确认约束和关系设计正确
4. 检查注释是否完整

## 📊 表设计模板

### 基础实体表
```sql
CREATE TABLE example_entities (
    -- 主键
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    
    -- 业务字段
    name VARCHAR(100) NOT NULL COMMENT '名称',
    description TEXT NULL COMMENT '描述',
    status ENUM('active', 'inactive') DEFAULT 'active' COMMENT '状态',
    
    -- 标准时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间',
    
    -- 索引
    INDEX idx_name (name),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='示例实体表';
```

### 关联表
```sql
CREATE TABLE entity_relations (
    entity_a_id BIGINT UNSIGNED NOT NULL COMMENT '实体A的ID',
    entity_b_id BIGINT UNSIGNED NOT NULL COMMENT '实体B的ID',
    relation_type VARCHAR(50) DEFAULT 'default' COMMENT '关系类型',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    
    PRIMARY KEY (entity_a_id, entity_b_id),
    FOREIGN KEY (entity_a_id) REFERENCES entity_as(id) ON DELETE CASCADE,
    FOREIGN KEY (entity_b_id) REFERENCES entity_bs(id) ON DELETE CASCADE,
    
    INDEX idx_entity_a_id (entity_a_id),
    INDEX idx_entity_b_id (entity_b_id),
    INDEX idx_relation_type (relation_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='实体关联表';
```

## 🔍 常用查询模式

### 分页查询
```sql
-- 基于偏移量的分页（适用于小数据量）
SELECT * FROM users 
WHERE deleted_at IS NULL 
ORDER BY created_at DESC 
LIMIT 20 OFFSET 0;

-- 基于游标的分页（适用于大数据量）
SELECT * FROM users 
WHERE deleted_at IS NULL AND id < 1000
ORDER BY id DESC 
LIMIT 20;
```

### 软删除查询
```sql
-- 查询未删除的记录
SELECT * FROM users WHERE deleted_at IS NULL;

-- 查询已删除的记录
SELECT * FROM users WHERE deleted_at IS NOT NULL;

-- 包含已删除记录的查询
SELECT * FROM users; -- 不加deleted_at条件
```

### 关联查询
```sql
-- 左连接查询
SELECT u.*, p.first_name, p.last_name
FROM users u
LEFT JOIN user_profiles p ON u.id = p.user_id
WHERE u.deleted_at IS NULL;

-- 多表关联查询
SELECT u.username, r.name as role_name, p.name as permission_name
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN roles r ON ur.role_id = r.id
JOIN role_permissions rp ON r.id = rp.role_id
JOIN permissions p ON rp.permission_id = p.id
WHERE u.deleted_at IS NULL;
```

## ⚠️ 注意事项

### 1. 性能考虑
- 避免在大表上进行全表扫描
- 合理使用索引，避免过多索引影响写入性能
- 对于大数据量表，考虑分区设计
- 定期分析和优化慢查询

### 2. 数据完整性
- 使用外键约束保证引用完整性
- 使用检查约束验证数据有效性
- 实现软删除而不是物理删除
- 定期备份重要数据

### 3. 安全性
- 不在数据库中存储明文密码
- 敏感数据需要加密存储
- 控制数据库访问权限
- 记录重要操作的审计日志

## 📞 获取帮助

如果在数据库设计过程中遇到问题：
- 📖 查看 [表设计标准](./table-design-standards.md)
- 💡 参考现有表的设计模式
- 🔧 在代码审查时寻求同事建议
- 📝 更新和完善相关文档

---

**提示**：良好的数据库设计是项目成功的基础，请严格遵循这些标准和最佳实践。
