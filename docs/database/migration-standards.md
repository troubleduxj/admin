# 数据库迁移规范

## 📋 概述

本文档定义了数据库迁移（Migration）的标准和最佳实践，确保数据库结构变更的安全性、可追溯性和团队协作的一致性。

## 🎯 迁移原则

### 1. 向后兼容性
- 新的迁移不应破坏现有功能
- 删除字段前应确保代码不再使用
- 重命名操作需要分步进行

### 2. 原子性
- 每个迁移文件应该是原子操作
- 要么全部成功，要么全部回滚
- 使用事务包装复杂操作

### 3. 可逆性
- 每个迁移都应该有对应的回滚操作
- 回滚操作应该经过测试验证
- 数据迁移需要考虑数据恢复

## 📁 文件命名规范

### 迁移文件命名
```
格式：YYYY_MM_DD_HHMMSS_description.sql
示例：
2024_03_15_143022_create_users_table.sql
2024_03_15_143045_add_email_index_to_users.sql
2024_03_15_143100_alter_users_add_phone_column.sql
```

### 命名规则
- **时间戳**：使用完整的时间戳确保唯一性和顺序性
- **描述**：使用英文，下划线分隔，简洁明了
- **动作前缀**：
  - `create_` - 创建表
  - `alter_` - 修改表结构
  - `add_` - 添加字段/索引
  - `drop_` - 删除字段/索引/表
  - `rename_` - 重命名
  - `migrate_` - 数据迁移

## 📝 迁移文件结构

### 基本模板
```sql
-- ============================================
-- 迁移文件：2024_03_15_143022_create_users_table.sql
-- 描述：创建用户表
-- 作者：开发者姓名
-- 创建时间：2024-03-15 14:30:22
-- ============================================

-- 开始事务
START TRANSACTION;

-- ============================================
-- 向前迁移（UP）
-- ============================================

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT '邮箱地址',
    password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希',
    status ENUM('active', 'inactive', 'banned') DEFAULT 'active' COMMENT '用户状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间',
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 提交事务
COMMIT;

-- ============================================
-- 回滚迁移（DOWN）- 注释形式保存
-- ============================================
/*
START TRANSACTION;
DROP TABLE IF EXISTS users;
COMMIT;
*/
```

## 🔄 迁移类型和示例

### 1. 创建表
```sql
-- ============================================
-- 创建表迁移示例
-- ============================================

START TRANSACTION;

CREATE TABLE products (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '产品ID',
    name VARCHAR(200) NOT NULL COMMENT '产品名称',
    description TEXT NULL COMMENT '产品描述',
    price DECIMAL(10,2) NOT NULL COMMENT '价格',
    stock_quantity INT UNSIGNED DEFAULT 0 COMMENT '库存数量',
    category_id BIGINT UNSIGNED NOT NULL COMMENT '分类ID',
    status ENUM('active', 'inactive', 'discontinued') DEFAULT 'active' COMMENT '产品状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间',
    
    INDEX idx_name (name),
    INDEX idx_category_id (category_id),
    INDEX idx_status (status),
    INDEX idx_price (price),
    INDEX idx_created_at (created_at),
    
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='产品表';

COMMIT;

-- 回滚操作
/*
START TRANSACTION;
DROP TABLE IF EXISTS products;
COMMIT;
*/
```

### 2. 添加字段
```sql
-- ============================================
-- 添加字段迁移示例
-- ============================================

START TRANSACTION;

-- 添加新字段
ALTER TABLE users 
ADD COLUMN phone VARCHAR(20) NULL COMMENT '手机号码' AFTER email,
ADD COLUMN avatar_url VARCHAR(500) NULL COMMENT '头像URL' AFTER phone;

-- 添加索引
ALTER TABLE users ADD INDEX idx_phone (phone);

COMMIT;

-- 回滚操作
/*
START TRANSACTION;
ALTER TABLE users DROP INDEX idx_phone;
ALTER TABLE users DROP COLUMN avatar_url;
ALTER TABLE users DROP COLUMN phone;
COMMIT;
*/
```

### 3. 修改字段
```sql
-- ============================================
-- 修改字段迁移示例
-- ============================================

START TRANSACTION;

-- 修改字段类型和属性
ALTER TABLE users 
MODIFY COLUMN username VARCHAR(100) NOT NULL COMMENT '用户名，支持更长长度';

-- 修改字段默认值
ALTER TABLE users 
ALTER COLUMN status SET DEFAULT 'inactive';

COMMIT;

-- 回滚操作
/*
START TRANSACTION;
ALTER TABLE users ALTER COLUMN status SET DEFAULT 'active';
ALTER TABLE users MODIFY COLUMN username VARCHAR(50) NOT NULL COMMENT '用户名';
COMMIT;
*/
```

### 4. 删除字段
```sql
-- ============================================
-- 删除字段迁移示例（谨慎操作）
-- ============================================

START TRANSACTION;

-- 首先删除相关索引
ALTER TABLE users DROP INDEX idx_old_field;

-- 然后删除字段
ALTER TABLE users DROP COLUMN old_field;

COMMIT;

-- 回滚操作（需要保存原字段定义）
/*
START TRANSACTION;
ALTER TABLE users ADD COLUMN old_field VARCHAR(100) NULL COMMENT '旧字段';
ALTER TABLE users ADD INDEX idx_old_field (old_field);
COMMIT;
*/
```

### 5. 创建索引
```sql
-- ============================================
-- 创建索引迁移示例
-- ============================================

START TRANSACTION;

-- 创建单字段索引
ALTER TABLE users ADD INDEX idx_last_login_at (last_login_at);

-- 创建复合索引
ALTER TABLE users ADD INDEX idx_status_created_at (status, created_at);

-- 创建唯一索引
ALTER TABLE users ADD UNIQUE KEY uk_phone (phone);

COMMIT;

-- 回滚操作
/*
START TRANSACTION;
ALTER TABLE users DROP INDEX uk_phone;
ALTER TABLE users DROP INDEX idx_status_created_at;
ALTER TABLE users DROP INDEX idx_last_login_at;
COMMIT;
*/
```

### 6. 数据迁移
```sql
-- ============================================
-- 数据迁移示例
-- ============================================

START TRANSACTION;

-- 数据转换和迁移
UPDATE users 
SET status = 'inactive' 
WHERE last_login_at < DATE_SUB(NOW(), INTERVAL 1 YEAR)
  AND status = 'active';

-- 数据清理
DELETE FROM user_sessions 
WHERE expires_at < NOW();

-- 插入初始数据
INSERT INTO roles (name, display_name, description) VALUES
('admin', '管理员', '系统管理员角色'),
('user', '普通用户', '普通用户角色');

COMMIT;

-- 回滚操作（数据迁移的回滚比较复杂，需要具体分析）
/*
-- 注意：数据迁移的回滚需要根据具体情况设计
-- 可能需要备份原始数据或记录变更日志
*/
```

## 🛡️ 安全迁移实践

### 1. 大表结构变更
```sql
-- 对于大表，使用在线DDL或分步操作
-- 示例：为大表添加字段

START TRANSACTION;

-- 步骤1：添加新字段（允许NULL）
ALTER TABLE large_table 
ADD COLUMN new_field VARCHAR(100) NULL COMMENT '新字段';

COMMIT;

-- 步骤2：分批更新数据（单独的迁移文件）
-- 步骤3：设置字段为NOT NULL（单独的迁移文件）
```

### 2. 重命名操作
```sql
-- 重命名字段需要分步进行

-- 第一步：添加新字段
ALTER TABLE users ADD COLUMN new_name VARCHAR(100) NULL;

-- 第二步：复制数据
UPDATE users SET new_name = old_name WHERE new_name IS NULL;

-- 第三步：设置新字段为NOT NULL
ALTER TABLE users MODIFY COLUMN new_name VARCHAR(100) NOT NULL;

-- 第四步：删除旧字段（在确认代码更新后）
-- ALTER TABLE users DROP COLUMN old_name;
```

### 3. 外键约束处理
```sql
-- 添加外键约束前的数据检查
START TRANSACTION;

-- 检查数据完整性
SELECT COUNT(*) FROM orders o 
LEFT JOIN users u ON o.user_id = u.id 
WHERE u.id IS NULL;

-- 如果没有孤立数据，添加外键约束
ALTER TABLE orders 
ADD CONSTRAINT fk_orders_user_id 
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT;

COMMIT;
```

## 📊 迁移执行流程

### 1. 开发阶段
```bash
# 1. 创建迁移文件
touch migrations/2024_03_15_143022_create_users_table.sql

# 2. 编写迁移内容
# 3. 在开发环境测试
mysql -u dev_user -p dev_database < migrations/2024_03_15_143022_create_users_table.sql

# 4. 测试回滚操作
# 5. 代码审查
```

### 2. 测试阶段
```bash
# 1. 在测试环境执行迁移
# 2. 运行自动化测试
# 3. 验证数据完整性
# 4. 性能测试
```

### 3. 生产部署
```bash
# 1. 备份数据库
mysqldump -u root -p production_db > backup_$(date +%Y%m%d_%H%M%S).sql

# 2. 执行迁移
mysql -u root -p production_db < migrations/2024_03_15_143022_create_users_table.sql

# 3. 验证迁移结果
# 4. 监控系统性能
```

## 🔍 迁移验证

### 1. 结构验证
```sql
-- 验证表结构
DESCRIBE users;

-- 验证索引
SHOW INDEX FROM users;

-- 验证约束
SELECT * FROM information_schema.TABLE_CONSTRAINTS 
WHERE TABLE_NAME = 'users';
```

### 2. 数据验证
```sql
-- 验证数据完整性
SELECT COUNT(*) FROM users;

-- 验证外键关系
SELECT COUNT(*) FROM orders o 
LEFT JOIN users u ON o.user_id = u.id 
WHERE u.id IS NULL;

-- 验证数据格式
SELECT * FROM users WHERE email NOT REGEXP '^[^@]+@[^@]+\.[^@]+$';
```

### 3. 性能验证
```sql
-- 检查查询性能
EXPLAIN SELECT * FROM users WHERE status = 'active';

-- 检查索引使用情况
SHOW STATUS LIKE 'Handler_read%';
```

## 📋 迁移检查清单

### 迁移前检查
- [ ] 迁移文件命名符合规范
- [ ] 包含完整的注释和说明
- [ ] 使用事务包装操作
- [ ] 编写了回滚操作
- [ ] 在开发环境测试通过
- [ ] 代码审查通过

### 迁移执行检查
- [ ] 数据库已备份
- [ ] 迁移文件语法正确
- [ ] 执行环境确认无误
- [ ] 有足够的磁盘空间
- [ ] 系统负载较低

### 迁移后检查
- [ ] 表结构符合预期
- [ ] 索引创建成功
- [ ] 数据完整性验证
- [ ] 应用功能正常
- [ ] 性能指标正常
- [ ] 更新相关文档

## ⚠️ 注意事项

### 1. 危险操作
```sql
-- 以下操作需要特别谨慎
DROP TABLE ...          -- 删除表
DROP COLUMN ...          -- 删除字段
TRUNCATE TABLE ...       -- 清空表数据
ALTER TABLE ... DROP INDEX ...  -- 删除索引
```

### 2. 性能影响
- 大表的结构变更可能锁表
- 添加索引会消耗大量IO
- 数据迁移可能影响查询性能
- 外键约束检查会增加开销

### 3. 兼容性考虑
- 不同MySQL版本的语法差异
- 存储引擎的特性限制
- 字符集和排序规则的影响
- 时区设置的影响

## 🔧 工具和脚本

### 迁移执行脚本
```bash
#!/bin/bash
# migrate.sh - 迁移执行脚本

set -e

DB_HOST=${DB_HOST:-localhost}
DB_USER=${DB_USER:-root}
DB_NAME=${DB_NAME:-myapp}
MIGRATION_DIR="./migrations"

echo "开始执行数据库迁移..."
echo "数据库: $DB_NAME"
echo "主机: $DB_HOST"

# 创建迁移记录表
mysql -h $DB_HOST -u $DB_USER -p$DB_PASS $DB_NAME << EOF
CREATE TABLE IF NOT EXISTS migrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    filename VARCHAR(255) NOT NULL UNIQUE,
    executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
EOF

# 执行未执行的迁移
for file in $MIGRATION_DIR/*.sql; do
    filename=$(basename "$file")
    
    # 检查是否已执行
    count=$(mysql -h $DB_HOST -u $DB_USER -p$DB_PASS $DB_NAME -se "SELECT COUNT(*) FROM migrations WHERE filename='$filename'")
    
    if [ "$count" -eq 0 ]; then
        echo "执行迁移: $filename"
        mysql -h $DB_HOST -u $DB_USER -p$DB_PASS $DB_NAME < "$file"
        mysql -h $DB_HOST -u $DB_USER -p$DB_PASS $DB_NAME -e "INSERT INTO migrations (filename) VALUES ('$filename')"
        echo "完成: $filename"
    else
        echo "跳过已执行的迁移: $filename"
    fi
done

echo "迁移执行完成！"
```

## 📞 获取帮助

如果在迁移过程中遇到问题：
- 📖 查看 [表设计标准](./table-design-standards.md)
- 💡 参考现有迁移文件的模式
- 🔧 在测试环境充分验证
- 📝 记录迁移过程和结果

---

**重要提醒**：数据库迁移是高风险操作，务必在生产环境执行前进行充分测试和备份！
