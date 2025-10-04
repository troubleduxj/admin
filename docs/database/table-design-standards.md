# 数据库表设计标准

## 📋 目录
- [概述](#概述)
- [命名规范](#命名规范)
- [字段设计标准](#字段设计标准)
- [索引设计规范](#索引设计规范)
- [约束设计标准](#约束设计标准)
- [数据类型规范](#数据类型规范)
- [表结构设计原则](#表结构设计原则)
- [标准字段定义](#标准字段定义)
- [关系设计规范](#关系设计规范)
- [性能优化建议](#性能优化建议)
- [文档化要求](#文档化要求)
- [示例表设计](#示例表设计)

## 概述

本文档定义了项目中数据库表设计的标准和最佳实践，旨在确保数据库结构的一致性、可维护性和性能。所有数据库表的设计都应遵循这些标准。

## 命名规范

### 表名命名规范

#### 基本规则
- **使用复数形式**：表名应使用复数形式，如 `users`、`orders`、`products`
- **小写字母**：所有表名使用小写字母
- **下划线分隔**：多个单词使用下划线分隔，如 `user_profiles`、`order_items`
- **有意义的名称**：表名应清晰表达表的用途和内容

#### 命名模式
```sql
-- ✅ 正确示例
users                    -- 用户表
user_profiles           -- 用户资料表
order_items             -- 订单项表
product_categories      -- 产品分类表
system_logs             -- 系统日志表

-- ❌ 错误示例
User                    -- 不应使用大写
user                    -- 应使用复数
userProfile             -- 不应使用驼峰命名
user-profile            -- 不应使用连字符
```

#### 特殊表命名
```sql
-- 关联表（多对多关系）
user_roles              -- 用户角色关联表
product_tags            -- 产品标签关联表

-- 日志表
audit_logs              -- 审计日志
error_logs              -- 错误日志
access_logs             -- 访问日志

-- 配置表
system_configs          -- 系统配置
app_settings            -- 应用设置

-- 临时表
temp_data_import        -- 临时数据导入表
```

#### 系统表命名策略

##### 方案一：模块前缀命名（推荐）
```sql
-- 认证授权模块
auth_users              -- 用户表
auth_roles              -- 角色表
auth_permissions        -- 权限表
auth_user_roles         -- 用户角色关联表

-- 系统管理模块
sys_configs             -- 系统配置表
sys_logs                -- 系统日志表
sys_notifications       -- 系统通知表
sys_settings            -- 系统设置表

-- 内容管理模块
cms_articles            -- 文章表
cms_categories          -- 分类表
cms_tags                -- 标签表
```

##### 方案二：语义化命名（简洁）
```sql
-- 系统核心表（无前缀，通过语义区分）
users                   -- 用户表
roles                   -- 角色表
permissions             -- 权限表
system_configs          -- 系统配置表
system_logs             -- 系统日志表

-- 业务功能表
products                -- 产品表
orders                  -- 订单表
customers               -- 客户表
```

##### ❌ 不推荐的命名方式
```sql
-- 避免技术性前缀
t_users                 -- ❌ 不推荐：t_ 前缀多余
tbl_users               -- ❌ 不推荐：tbl_ 前缀多余
tb_users                -- ❌ 不推荐：tb_ 前缀多余

-- 避免过度复杂的前缀
t_sys_auth_users        -- ❌ 不推荐：过于冗长
system_auth_user_table  -- ❌ 不推荐：包含table关键字
```

### 字段名命名规范

#### 基本规则
- **小写字母**：所有字段名使用小写字母
- **下划线分隔**：多个单词使用下划线分隔
- **描述性名称**：字段名应清晰描述字段内容
- **避免保留字**：不使用数据库保留字作为字段名

#### 标准字段命名
```sql
-- 主键
id                      -- 主键ID

-- 外键
user_id                 -- 用户ID外键
category_id             -- 分类ID外键
parent_id               -- 父级ID

-- 时间字段
created_at              -- 创建时间
updated_at              -- 更新时间
deleted_at              -- 删除时间（软删除）
published_at            -- 发布时间
expired_at              -- 过期时间

-- 状态字段
status                  -- 状态
is_active               -- 是否激活
is_deleted              -- 是否删除
is_published            -- 是否发布

-- 计数字段
view_count              -- 查看次数
like_count              -- 点赞次数
comment_count           -- 评论次数

-- 排序字段
sort_order              -- 排序顺序
display_order           -- 显示顺序
```

## 字段设计标准

### 必需字段

每个表都应包含以下标准字段：

```sql
CREATE TABLE example_table (
    -- 主键（必需）
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    
    -- 时间戳（必需）
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- 软删除（推荐）
    deleted_at TIMESTAMP NULL DEFAULT NULL,
    
    -- 业务字段
    -- ...
    
    -- 索引
    INDEX idx_created_at (created_at),
    INDEX idx_updated_at (updated_at),
    INDEX idx_deleted_at (deleted_at)
);
```

### 字段属性规范

#### 主键设计
```sql
-- ✅ 推荐：使用BIGINT自增主键
id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY

-- ✅ 可选：使用UUID（分布式系统）
id CHAR(36) PRIMARY KEY DEFAULT (UUID())

-- ❌ 不推荐：使用业务字段作为主键
email VARCHAR(255) PRIMARY KEY  -- 不推荐
```

#### 外键设计
```sql
-- ✅ 正确的外键设计
user_id BIGINT UNSIGNED NOT NULL,
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
INDEX idx_user_id (user_id)

-- 外键命名规范
CONSTRAINT fk_orders_user_id FOREIGN KEY (user_id) REFERENCES users(id)
```

#### 字段约束
```sql
-- NOT NULL 约束
name VARCHAR(100) NOT NULL,                    -- 必填字段
email VARCHAR(255) NOT NULL UNIQUE,           -- 唯一且必填

-- DEFAULT 值
status ENUM('active', 'inactive') DEFAULT 'active',
is_published BOOLEAN DEFAULT FALSE,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

-- CHECK 约束（MySQL 8.0+）
age INT CHECK (age >= 0 AND age <= 150),
price DECIMAL(10,2) CHECK (price >= 0)
```

## 索引设计规范

### 索引命名规范
```sql
-- 主键索引
PRIMARY KEY                     -- 系统自动命名

-- 唯一索引
UNIQUE KEY uk_users_email (email)
UNIQUE KEY uk_users_username (username)

-- 普通索引
INDEX idx_users_status (status)
INDEX idx_users_created_at (created_at)

-- 复合索引
INDEX idx_orders_user_status (user_id, status)
INDEX idx_products_category_price (category_id, price)

-- 外键索引
INDEX idx_orders_user_id (user_id)
```

### 索引设计原则

#### 1. 必需索引
```sql
-- 主键索引（自动创建）
PRIMARY KEY (id)

-- 外键索引（必须手动创建）
INDEX idx_user_id (user_id)

-- 唯一约束索引
UNIQUE KEY uk_email (email)

-- 时间字段索引
INDEX idx_created_at (created_at)
INDEX idx_updated_at (updated_at)
```

#### 2. 查询优化索引
```sql
-- 基于WHERE条件的索引
INDEX idx_status (status)                      -- WHERE status = 'active'
INDEX idx_user_status (user_id, status)       -- WHERE user_id = ? AND status = ?

-- 基于ORDER BY的索引
INDEX idx_created_at_desc (created_at DESC)   -- ORDER BY created_at DESC

-- 覆盖索引
INDEX idx_user_name_email (user_id, name, email)  -- 包含查询所需的所有字段
```

## 约束设计标准

### 主键约束
```sql
-- 单字段主键
id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY

-- 复合主键（关联表）
PRIMARY KEY (user_id, role_id)
```

### 外键约束
```sql
-- 标准外键约束
CONSTRAINT fk_orders_user_id 
    FOREIGN KEY (user_id) REFERENCES users(id) 
    ON DELETE CASCADE ON UPDATE CASCADE

-- 软删除场景的外键
CONSTRAINT fk_orders_user_id 
    FOREIGN KEY (user_id) REFERENCES users(id) 
    ON DELETE RESTRICT ON UPDATE CASCADE
```

### 唯一约束
```sql
-- 单字段唯一约束
UNIQUE KEY uk_users_email (email)
UNIQUE KEY uk_users_username (username)

-- 复合唯一约束
UNIQUE KEY uk_user_product (user_id, product_id)
```

### 检查约束
```sql
-- 数值范围约束
age INT CHECK (age >= 0 AND age <= 150)
price DECIMAL(10,2) CHECK (price >= 0)

-- 枚举值约束
status ENUM('draft', 'published', 'archived') NOT NULL

-- 字符串长度约束
name VARCHAR(100) NOT NULL CHECK (LENGTH(name) >= 2)
```

## 数据类型规范

### 数值类型
```sql
-- 整数类型
TINYINT             -- 1字节，-128到127
SMALLINT            -- 2字节，-32768到32767
MEDIUMINT           -- 3字节，-8388608到8388607
INT                 -- 4字节，-2147483648到2147483647
BIGINT              -- 8字节，更大范围

-- 无符号整数（推荐用于ID）
TINYINT UNSIGNED    -- 0到255
INT UNSIGNED        -- 0到4294967295
BIGINT UNSIGNED     -- 0到18446744073709551615

-- 小数类型
DECIMAL(10,2)       -- 精确小数，用于金额
FLOAT               -- 单精度浮点数
DOUBLE              -- 双精度浮点数
```

### 字符串类型
```sql
-- 固定长度字符串
CHAR(10)            -- 固定10个字符，适用于固定长度数据

-- 可变长度字符串
VARCHAR(255)        -- 可变长度，最大255字符
VARCHAR(500)        -- 较长的可变字符串

-- 文本类型
TEXT                -- 最大65535字符
MEDIUMTEXT          -- 最大16777215字符
LONGTEXT            -- 最大4294967295字符

-- 二进制类型
BINARY(16)          -- 固定长度二进制数据
VARBINARY(255)      -- 可变长度二进制数据
BLOB                -- 二进制大对象
```

### 时间类型
```sql
-- 日期时间类型
DATETIME            -- 1000-01-01 00:00:00 到 9999-12-31 23:59:59
TIMESTAMP           -- 1970-01-01 00:00:01 到 2038-01-19 03:14:07
DATE                -- 日期，YYYY-MM-DD
TIME                -- 时间，HH:MM:SS
YEAR                -- 年份，YYYY

-- 推荐使用
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

### 布尔类型
```sql
-- 布尔值
BOOLEAN             -- 等同于TINYINT(1)
TINYINT(1)          -- 0表示false，1表示true

-- 推荐命名
is_active BOOLEAN DEFAULT TRUE
is_deleted BOOLEAN DEFAULT FALSE
is_published BOOLEAN DEFAULT FALSE
```

### 枚举类型
```sql
-- 枚举类型
status ENUM('draft', 'published', 'archived') DEFAULT 'draft'
priority ENUM('low', 'medium', 'high') DEFAULT 'medium'
gender ENUM('male', 'female', 'other') DEFAULT NULL
```

## 表结构设计原则

### 1. 范式化设计

#### 第一范式（1NF）
- 每个字段都是原子性的，不可再分
- 每行数据都是唯一的

```sql
-- ❌ 违反1NF
CREATE TABLE users (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    phones VARCHAR(255)  -- 存储多个电话号码，违反原子性
);

-- ✅ 符合1NF
CREATE TABLE users (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE user_phones (
    id INT PRIMARY KEY,
    user_id INT,
    phone VARCHAR(20),
    type ENUM('mobile', 'home', 'work')
);
```

#### 第二范式（2NF）
- 符合1NF
- 非主键字段完全依赖于主键

```sql
-- ❌ 违反2NF
CREATE TABLE order_items (
    order_id INT,
    product_id INT,
    product_name VARCHAR(100),  -- 依赖于product_id，不依赖于复合主键
    quantity INT,
    PRIMARY KEY (order_id, product_id)
);

-- ✅ 符合2NF
CREATE TABLE order_items (
    order_id INT,
    product_id INT,
    quantity INT,
    PRIMARY KEY (order_id, product_id)
);

CREATE TABLE products (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);
```

#### 第三范式（3NF）
- 符合2NF
- 非主键字段不依赖于其他非主键字段

```sql
-- ❌ 违反3NF
CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT,
    customer_name VARCHAR(100),  -- 依赖于customer_id，不直接依赖于主键
    total_amount DECIMAL(10,2)
);

-- ✅ 符合3NF
CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT,
    total_amount DECIMAL(10,2)
);

CREATE TABLE customers (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);
```

### 2. 反范式化考虑

在某些情况下，为了性能考虑，可以适当反范式化：

```sql
-- 为了查询性能，可以冗余一些字段
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    user_name VARCHAR(100),      -- 冗余字段，避免JOIN查询
    total_amount DECIMAL(10,2),
    item_count INT DEFAULT 0,    -- 冗余字段，避免COUNT查询
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 标准字段定义

### 通用字段模板

```sql
-- 基础实体表模板
CREATE TABLE base_entity (
    -- 主键
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '主键ID',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间（软删除）',
    
    -- 创建者信息
    created_by BIGINT UNSIGNED NULL COMMENT '创建者ID',
    updated_by BIGINT UNSIGNED NULL COMMENT '更新者ID',
    
    -- 版本控制
    version INT UNSIGNED DEFAULT 1 COMMENT '版本号',
    
    -- 索引
    INDEX idx_created_at (created_at),
    INDEX idx_updated_at (updated_at),
    INDEX idx_deleted_at (deleted_at),
    INDEX idx_created_by (created_by),
    
    -- 外键约束
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='基础实体表';
```

### 用户相关字段
```sql
-- 用户基础信息字段
username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
email VARCHAR(255) NOT NULL UNIQUE COMMENT '邮箱地址',
phone VARCHAR(20) NULL COMMENT '手机号码',
password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希',
salt VARCHAR(32) NOT NULL COMMENT '密码盐值',
nickname VARCHAR(100) NULL COMMENT '昵称',
avatar_url VARCHAR(500) NULL COMMENT '头像URL',
gender ENUM('male', 'female', 'other') NULL COMMENT '性别',
birthday DATE NULL COMMENT '生日',
status ENUM('active', 'inactive', 'banned') DEFAULT 'active' COMMENT '用户状态',
last_login_at TIMESTAMP NULL COMMENT '最后登录时间',
last_login_ip VARCHAR(45) NULL COMMENT '最后登录IP'
```

### 内容相关字段
```sql
-- 内容基础字段
title VARCHAR(200) NOT NULL COMMENT '标题',
slug VARCHAR(200) NULL UNIQUE COMMENT 'URL别名',
content LONGTEXT NULL COMMENT '内容',
excerpt TEXT NULL COMMENT '摘要',
featured_image VARCHAR(500) NULL COMMENT '特色图片',
status ENUM('draft', 'published', 'archived') DEFAULT 'draft' COMMENT '状态',
published_at TIMESTAMP NULL COMMENT '发布时间',
view_count INT UNSIGNED DEFAULT 0 COMMENT '浏览次数',
like_count INT UNSIGNED DEFAULT 0 COMMENT '点赞次数',
comment_count INT UNSIGNED DEFAULT 0 COMMENT '评论次数',
sort_order INT DEFAULT 0 COMMENT '排序顺序'
```

### 系统相关字段
```sql
-- 系统配置字段
config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
config_value TEXT NULL COMMENT '配置值',
config_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string' COMMENT '配置类型',
description TEXT NULL COMMENT '配置描述',
is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统配置',
is_public BOOLEAN DEFAULT FALSE COMMENT '是否公开配置'
```

## 关系设计规范

### 一对一关系
```sql
-- 用户表
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 用户资料表（一对一）
CREATE TABLE user_profiles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL UNIQUE,  -- 外键且唯一
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    bio TEXT,
    avatar_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
);
```

### 一对多关系
```sql
-- 分类表（一）
CREATE TABLE categories (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 文章表（多）
CREATE TABLE articles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    category_id BIGINT UNSIGNED NOT NULL,  -- 外键
    title VARCHAR(200) NOT NULL,
    content LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
    INDEX idx_category_id (category_id)
);
```

### 多对多关系
```sql
-- 用户表
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 角色表
CREATE TABLE roles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 用户角色关联表（多对多）
CREATE TABLE user_roles (
    user_id BIGINT UNSIGNED NOT NULL,
    role_id BIGINT UNSIGNED NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    assigned_by BIGINT UNSIGNED NULL,
    
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
    
    INDEX idx_user_id (user_id),
    INDEX idx_role_id (role_id),
    INDEX idx_assigned_at (assigned_at)
);
```

### 自关联关系
```sql
-- 分类表（树形结构）
CREATE TABLE categories (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    parent_id BIGINT UNSIGNED NULL,  -- 自关联外键
    name VARCHAR(100) NOT NULL,
    level TINYINT UNSIGNED DEFAULT 1,  -- 层级
    path VARCHAR(500) NULL,  -- 路径，如：/1/2/3/
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_parent_id (parent_id),
    INDEX idx_level (level),
    INDEX idx_sort_order (sort_order)
);
```

## 性能优化建议

### 1. 索引优化
```sql
-- 复合索引的字段顺序很重要
-- 根据查询频率和选择性排序
INDEX idx_user_status_created (user_id, status, created_at)

-- 覆盖索引，避免回表查询
INDEX idx_user_name_email (user_id, name, email)

-- 前缀索引，节省空间
INDEX idx_title_prefix (title(50))
```

### 2. 分区表设计
```sql
-- 按时间分区
CREATE TABLE logs (
    id BIGINT UNSIGNED AUTO_INCREMENT,
    user_id BIGINT UNSIGNED,
    action VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id, created_at)
) PARTITION BY RANGE (YEAR(created_at)) (
    PARTITION p2023 VALUES LESS THAN (2024),
    PARTITION p2024 VALUES LESS THAN (2025),
    PARTITION p2025 VALUES LESS THAN (2026)
);
```

### 3. 字段类型优化
```sql
-- 使用合适的字段类型和长度
status TINYINT UNSIGNED,           -- 而不是VARCHAR(20)
is_active BOOLEAN,                 -- 而不是VARCHAR(10)
price DECIMAL(10,2),               -- 而不是DOUBLE
created_at TIMESTAMP,              -- 而不是VARCHAR(50)
```

## 文档化要求

### 表注释
```sql
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名，3-50个字符',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT '邮箱地址',
    password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希值',
    status ENUM('active', 'inactive', 'banned') DEFAULT 'active' COMMENT '用户状态：active-活跃，inactive-非活跃，banned-已封禁',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户基础信息表';
```

### 数据字典文档
每个表都应该有对应的数据字典文档，包含：
- 表的用途和业务含义
- 字段详细说明
- 索引说明
- 约束说明
- 关联关系说明
- 业务规则说明

## 示例表设计

### 系统表设计示例

#### 方案一：使用模块前缀
```sql
-- ============================================
-- 认证授权模块表设计
-- ============================================

-- 用户表
CREATE TABLE auth_users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT '邮箱地址',
    password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希值',
    status ENUM('active', 'inactive', 'banned') DEFAULT 'active' COMMENT '用户状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间',
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统用户表';

-- 角色表
CREATE TABLE auth_roles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '角色ID',
    name VARCHAR(50) NOT NULL UNIQUE COMMENT '角色名称',
    display_name VARCHAR(100) NOT NULL COMMENT '显示名称',
    description TEXT NULL COMMENT '角色描述',
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统角色',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    INDEX idx_name (name),
    INDEX idx_is_system (is_system)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统角色表';

-- 权限表
CREATE TABLE auth_permissions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '权限ID',
    name VARCHAR(100) NOT NULL UNIQUE COMMENT '权限名称',
    display_name VARCHAR(100) NOT NULL COMMENT '显示名称',
    module VARCHAR(50) NOT NULL COMMENT '所属模块',
    action VARCHAR(50) NOT NULL COMMENT '操作类型',
    resource VARCHAR(100) NULL COMMENT '资源标识',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    
    INDEX idx_name (name),
    INDEX idx_module (module),
    INDEX idx_module_action (module, action)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统权限表';

-- ============================================
-- 系统管理模块表设计
-- ============================================

-- 系统配置表
CREATE TABLE sys_configs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '配置ID',
    config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
    config_value TEXT NULL COMMENT '配置值',
    config_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string' COMMENT '配置类型',
    description TEXT NULL COMMENT '配置描述',
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统配置',
    is_public BOOLEAN DEFAULT FALSE COMMENT '是否公开配置',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    INDEX idx_config_key (config_key),
    INDEX idx_is_system (is_system),
    INDEX idx_is_public (is_public)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';

-- 系统日志表
CREATE TABLE sys_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '日志ID',
    user_id BIGINT UNSIGNED NULL COMMENT '操作用户ID',
    action VARCHAR(100) NOT NULL COMMENT '操作动作',
    module VARCHAR(50) NOT NULL COMMENT '操作模块',
    resource_type VARCHAR(50) NULL COMMENT '资源类型',
    resource_id VARCHAR(100) NULL COMMENT '资源ID',
    ip_address VARCHAR(45) NULL COMMENT 'IP地址',
    user_agent TEXT NULL COMMENT '用户代理',
    request_data JSON NULL COMMENT '请求数据',
    response_data JSON NULL COMMENT '响应数据',
    status ENUM('success', 'failed', 'error') DEFAULT 'success' COMMENT '执行状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_module (module),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_module_action (module, action),
    
    FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统操作日志表';
```

#### 方案二：语义化命名
```sql
-- ============================================
-- 语义化命名的系统表设计
-- ============================================

-- 用户表（系统核心表）
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT '邮箱地址',
    password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希值',
    status ENUM('active', 'inactive', 'banned') DEFAULT 'active' COMMENT '用户状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间',
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 系统配置表（通过表名语义区分）
CREATE TABLE system_configs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '配置ID',
    config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
    config_value TEXT NULL COMMENT '配置值',
    config_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string' COMMENT '配置类型',
    description TEXT NULL COMMENT '配置描述',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    INDEX idx_config_key (config_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';

-- 系统日志表（通过表名语义区分）
CREATE TABLE system_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '日志ID',
    user_id BIGINT UNSIGNED NULL COMMENT '操作用户ID',
    action VARCHAR(100) NOT NULL COMMENT '操作动作',
    module VARCHAR(50) NOT NULL COMMENT '操作模块',
    ip_address VARCHAR(45) NULL COMMENT 'IP地址',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at),
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统日志表';
```

### 用户管理模块
```sql
-- 用户表
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT '邮箱地址',
    phone VARCHAR(20) NULL UNIQUE COMMENT '手机号码',
    password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希值',
    nickname VARCHAR(100) NULL COMMENT '昵称',
    avatar_url VARCHAR(500) NULL COMMENT '头像URL',
    status ENUM('active', 'inactive', 'banned') DEFAULT 'active' COMMENT '用户状态',
    email_verified_at TIMESTAMP NULL COMMENT '邮箱验证时间',
    phone_verified_at TIMESTAMP NULL COMMENT '手机验证时间',
    last_login_at TIMESTAMP NULL COMMENT '最后登录时间',
    last_login_ip VARCHAR(45) NULL COMMENT '最后登录IP',
    login_count INT UNSIGNED DEFAULT 0 COMMENT '登录次数',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间',
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户基础信息表';

-- 用户资料表
CREATE TABLE user_profiles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '资料ID',
    user_id BIGINT UNSIGNED NOT NULL UNIQUE COMMENT '用户ID',
    first_name VARCHAR(50) NULL COMMENT '名',
    last_name VARCHAR(50) NULL COMMENT '姓',
    gender ENUM('male', 'female', 'other') NULL COMMENT '性别',
    birthday DATE NULL COMMENT '生日',
    bio TEXT NULL COMMENT '个人简介',
    website VARCHAR(255) NULL COMMENT '个人网站',
    location VARCHAR(100) NULL COMMENT '所在地',
    timezone VARCHAR(50) DEFAULT 'UTC' COMMENT '时区',
    language VARCHAR(10) DEFAULT 'en' COMMENT '语言偏好',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_location (location)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户详细资料表';

-- 角色表
CREATE TABLE roles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '角色ID',
    name VARCHAR(50) NOT NULL UNIQUE COMMENT '角色名称',
    display_name VARCHAR(100) NOT NULL COMMENT '显示名称',
    description TEXT NULL COMMENT '角色描述',
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统角色',
    sort_order INT DEFAULT 0 COMMENT '排序顺序',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    INDEX idx_name (name),
    INDEX idx_is_system (is_system),
    INDEX idx_sort_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='角色表';

-- 权限表
CREATE TABLE permissions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '权限ID',
    name VARCHAR(100) NOT NULL UNIQUE COMMENT '权限名称',
    display_name VARCHAR(100) NOT NULL COMMENT '显示名称',
    description TEXT NULL COMMENT '权限描述',
    module VARCHAR(50) NOT NULL COMMENT '所属模块',
    action VARCHAR(50) NOT NULL COMMENT '操作类型',
    resource VARCHAR(100) NULL COMMENT '资源标识',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    INDEX idx_name (name),
    INDEX idx_module (module),
    INDEX idx_action (action),
    INDEX idx_module_action (module, action)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='权限表';

-- 用户角色关联表
CREATE TABLE user_roles (
    user_id BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
    role_id BIGINT UNSIGNED NOT NULL COMMENT '角色ID',
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '分配时间',
    assigned_by BIGINT UNSIGNED NULL COMMENT '分配者ID',
    expires_at TIMESTAMP NULL COMMENT '过期时间',
    
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
    
    INDEX idx_user_id (user_id),
    INDEX idx_role_id (role_id),
    INDEX idx_assigned_at (assigned_at),
    INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户角色关联表';

-- 角色权限关联表
CREATE TABLE role_permissions (
    role_id BIGINT UNSIGNED NOT NULL COMMENT '角色ID',
    permission_id BIGINT UNSIGNED NOT NULL COMMENT '权限ID',
    granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '授权时间',
    granted_by BIGINT UNSIGNED NULL COMMENT '授权者ID',
    
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE,
    FOREIGN KEY (granted_by) REFERENCES users(id) ON DELETE SET NULL,
    
    INDEX idx_role_id (role_id),
    INDEX idx_permission_id (permission_id),
    INDEX idx_granted_at (granted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='角色权限关联表';
```

## 总结

遵循这些数据库表设计标准可以确保：

1. **一致性**：所有表结构遵循统一的命名和设计规范
2. **可维护性**：清晰的结构和完整的文档便于维护
3. **性能**：合理的索引和字段类型设计保证查询性能
4. **扩展性**：标准化的设计便于后续功能扩展
5. **安全性**：适当的约束和关系设计保证数据完整性

所有开发人员在设计数据库表时都应严格遵循这些标准，并在代码审查时进行检查。
