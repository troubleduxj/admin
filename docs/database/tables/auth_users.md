# auth_users - 用户表

## 表说明

用户基础信息表，存储系统中所有用户的核心信息，包括认证凭据、基本资料和状态信息。

## 表结构

```sql
CREATE TABLE auth_users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名，3-50个字符，唯一',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT '邮箱地址，用于登录和通知',
    phone VARCHAR(20) NULL UNIQUE COMMENT '手机号码，可选，用于登录和验证',
    password_hash VARCHAR(255) NOT NULL COMMENT '密码哈希值，使用bcrypt加密',
    salt VARCHAR(32) NOT NULL COMMENT '密码盐值，增强安全性',
    
    -- 基本信息
    nickname VARCHAR(100) NULL COMMENT '用户昵称，显示名称',
    avatar_url VARCHAR(500) NULL COMMENT '头像URL地址',
    gender ENUM('male', 'female', 'other') NULL COMMENT '性别：male-男，female-女，other-其他',
    birthday DATE NULL COMMENT '生日',
    bio TEXT NULL COMMENT '个人简介',
    
    -- 状态信息
    status ENUM('active', 'inactive', 'banned', 'pending') DEFAULT 'pending' COMMENT '用户状态：active-活跃，inactive-非活跃，banned-已封禁，pending-待激活',
    is_verified BOOLEAN DEFAULT FALSE COMMENT '是否已验证邮箱',
    is_phone_verified BOOLEAN DEFAULT FALSE COMMENT '是否已验证手机',
    
    -- 登录信息
    last_login_at TIMESTAMP NULL COMMENT '最后登录时间',
    last_login_ip VARCHAR(45) NULL COMMENT '最后登录IP地址，支持IPv6',
    login_count INT UNSIGNED DEFAULT 0 COMMENT '登录次数统计',
    failed_login_count INT UNSIGNED DEFAULT 0 COMMENT '连续失败登录次数',
    locked_until TIMESTAMP NULL COMMENT '账户锁定到期时间',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间，软删除',
    
    -- 索引
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at),
    INDEX idx_last_login_at (last_login_at),
    INDEX idx_status_created (status, created_at)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户基础信息表';
```

## 字段详细说明

### 主键字段
- **id**: 用户唯一标识，自增主键，使用BIGINT支持大量用户

### 认证字段
- **username**: 用户名，用于登录，3-50个字符，支持字母、数字、下划线
- **email**: 邮箱地址，用于登录和接收通知，必须唯一
- **phone**: 手机号码，可选，支持国际格式
- **password_hash**: 密码哈希值，使用bcrypt算法加密
- **salt**: 密码盐值，32位随机字符串

### 基本信息字段
- **nickname**: 用户昵称，用于显示，可以包含中文
- **avatar_url**: 头像URL，支持本地存储或CDN链接
- **gender**: 性别，枚举类型，支持多元化性别选择
- **birthday**: 生日，DATE类型，用于年龄计算和生日提醒
- **bio**: 个人简介，TEXT类型，支持较长文本

### 状态字段
- **status**: 用户状态，控制用户是否可以正常使用系统
- **is_verified**: 邮箱验证状态，影响某些功能的使用
- **is_phone_verified**: 手机验证状态，用于安全验证

### 安全字段
- **failed_login_count**: 连续失败登录次数，用于账户保护
- **locked_until**: 账户锁定时间，防止暴力破解

## 索引说明

### 主要索引
- **PRIMARY KEY (id)**: 主键索引，查询性能最优
- **UNIQUE KEY (username)**: 用户名唯一索引，登录查询
- **UNIQUE KEY (email)**: 邮箱唯一索引，登录查询
- **UNIQUE KEY (phone)**: 手机号唯一索引，登录查询

### 查询索引
- **idx_status**: 状态索引，用于筛选活跃用户
- **idx_created_at**: 创建时间索引，用于排序和统计
- **idx_last_login_at**: 最后登录时间索引，用于活跃度分析
- **idx_status_created**: 复合索引，状态+创建时间，常用查询组合

## 业务规则

### 数据验证
1. **用户名规则**：3-50个字符，只能包含字母、数字、下划线
2. **邮箱格式**：必须符合邮箱格式规范
3. **手机号格式**：支持国内外手机号格式
4. **密码强度**：至少8位，包含大小写字母、数字

### 状态管理
1. **新用户默认状态**：pending（待激活）
2. **激活流程**：邮箱验证后状态变为active
3. **封禁机制**：管理员可将用户状态设为banned
4. **自动锁定**：连续登录失败5次自动锁定30分钟

### 安全策略
1. **密码加密**：使用bcrypt算法，成本因子12
2. **登录限制**：同一IP 1分钟内最多尝试5次
3. **会话管理**：登录后更新last_login_at和last_login_ip
4. **软删除**：用户删除使用软删除，保留数据完整性

## 关联关系

### 一对多关系
- **auth_users** → **auth_user_roles** (一个用户可以有多个角色)
- **auth_users** → **sys_logs** (一个用户可以有多条操作日志)
- **auth_users** → **cms_articles** (一个用户可以创建多篇文章)

### 外键约束
```sql
-- 在相关表中添加外键约束
ALTER TABLE auth_user_roles 
ADD CONSTRAINT fk_user_roles_user_id 
FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE CASCADE;

ALTER TABLE sys_logs 
ADD CONSTRAINT fk_logs_user_id 
FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE SET NULL;
```

## 示例数据

```sql
INSERT INTO auth_users (
    username, email, password_hash, salt, nickname, status, is_verified
) VALUES 
(
    'admin', 
    'admin@system.com', 
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6uk6L7Q1JG', 
    'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    '系统管理员', 
    'active', 
    TRUE
),
(
    'user001', 
    'user001@example.com', 
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6uk6L7Q1JG', 
    'b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7',
    '普通用户', 
    'active', 
    TRUE
);
```

## 常用查询

### 用户登录验证
```sql
SELECT id, username, email, password_hash, salt, status 
FROM auth_users 
WHERE (username = ? OR email = ?) 
    AND status = 'active' 
    AND deleted_at IS NULL;
```

### 活跃用户统计
```sql
SELECT COUNT(*) as active_users 
FROM auth_users 
WHERE status = 'active' 
    AND deleted_at IS NULL;
```

### 最近注册用户
```sql
SELECT id, username, nickname, created_at 
FROM auth_users 
WHERE deleted_at IS NULL 
ORDER BY created_at DESC 
LIMIT 10;
```

### 长期未登录用户
```sql
SELECT id, username, email, last_login_at 
FROM auth_users 
WHERE status = 'active' 
    AND (last_login_at IS NULL OR last_login_at < DATE_SUB(NOW(), INTERVAL 90 DAY))
    AND deleted_at IS NULL;
```

## 维护建议

### 定期清理
1. **软删除数据**：定期清理超过1年的软删除用户数据
2. **登录日志**：清理超过6个月的登录失败记录
3. **锁定状态**：自动解除过期的账户锁定

### 性能优化
1. **分区策略**：按创建时间分区，提高查询性能
2. **索引维护**：定期分析索引使用情况，优化查询
3. **数据归档**：将长期不活跃用户数据归档到历史表

### 安全加固
1. **密码策略**：定期提醒用户更新密码
2. **异常监控**：监控异常登录行为
3. **数据加密**：敏感字段考虑额外加密存储

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础用户信息和认证功能
- **v1.1** (计划): 添加多因素认证支持
- **v1.2** (计划): 添加社交登录集成字段
