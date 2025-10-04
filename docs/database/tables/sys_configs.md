# sys_configs - 系统配置表

## 表说明

系统配置表，存储系统运行所需的各种配置参数。支持不同数据类型、配置分组、版本管理和动态更新。

## 表结构

```sql
CREATE TABLE sys_configs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '配置ID',
    config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键，英文标识，如site.name',
    config_value TEXT NULL COMMENT '配置值，支持长文本和JSON格式',
    default_value TEXT NULL COMMENT '默认值，用于重置配置',
    
    -- 配置分类
    group_name VARCHAR(50) NOT NULL COMMENT '配置分组，如site、email、storage',
    category VARCHAR(50) NULL COMMENT '配置分类，如basic、advanced、security',
    
    -- 数据类型
    data_type ENUM('string', 'number', 'boolean', 'json', 'array', 'object') DEFAULT 'string' COMMENT '数据类型',
    value_format VARCHAR(100) NULL COMMENT '值格式，如email、url、color、date',
    
    -- 配置属性
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统配置，系统配置不可删除',
    is_public BOOLEAN DEFAULT FALSE COMMENT '是否公开配置，公开配置可被前端访问',
    is_encrypted BOOLEAN DEFAULT FALSE COMMENT '是否加密存储，敏感信息需要加密',
    is_required BOOLEAN DEFAULT FALSE COMMENT '是否必需配置，必需配置不能为空',
    
    -- 显示控制
    display_name VARCHAR(100) NOT NULL COMMENT '显示名称，用于界面显示',
    description TEXT NULL COMMENT '配置描述，详细说明配置的作用',
    placeholder VARCHAR(200) NULL COMMENT '输入提示，表单输入的占位符',
    help_text TEXT NULL COMMENT '帮助文本，详细的使用说明',
    
    -- 验证规则
    validation_rules JSON NULL COMMENT '验证规则，JSON格式的验证条件',
    min_value DECIMAL(20,6) NULL COMMENT '最小值，数值类型的最小值限制',
    max_value DECIMAL(20,6) NULL COMMENT '最大值，数值类型的最大值限制',
    min_length INT UNSIGNED NULL COMMENT '最小长度，字符串类型的最小长度',
    max_length INT UNSIGNED NULL COMMENT '最大长度，字符串类型的最大长度',
    allowed_values JSON NULL COMMENT '允许的值，枚举类型的可选值列表',
    
    -- 显示控制
    input_type ENUM('text', 'textarea', 'number', 'email', 'url', 'password', 'select', 'radio', 'checkbox', 'switch', 'color', 'date', 'datetime', 'file', 'image') DEFAULT 'text' COMMENT '输入类型',
    sort_order INT DEFAULT 0 COMMENT '排序顺序，同组内的显示顺序',
    is_visible BOOLEAN DEFAULT TRUE COMMENT '是否可见，控制是否在配置界面显示',
    is_editable BOOLEAN DEFAULT TRUE COMMENT '是否可编辑，控制是否允许修改',
    
    -- 版本控制
    version INT UNSIGNED DEFAULT 1 COMMENT '配置版本号',
    last_modified_by BIGINT UNSIGNED NULL COMMENT '最后修改者ID',
    
    -- 缓存控制
    cache_ttl INT UNSIGNED DEFAULT 3600 COMMENT '缓存TTL（秒），0表示不缓存',
    last_cached_at TIMESTAMP NULL COMMENT '最后缓存时间',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间，软删除',
    
    -- 索引
    INDEX idx_config_key (config_key),
    INDEX idx_group_name (group_name),
    INDEX idx_category (category),
    INDEX idx_is_system (is_system),
    INDEX idx_is_public (is_public),
    INDEX idx_is_required (is_required),
    INDEX idx_sort_order (sort_order),
    INDEX idx_group_sort (group_name, sort_order),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at),
    INDEX idx_last_modified_by (last_modified_by),
    
    -- 外键约束
    FOREIGN KEY (last_modified_by) REFERENCES auth_users(id) ON DELETE SET NULL
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';
```

## 字段详细说明

### 基本信息字段
- **config_key**: 配置键，采用分组.名称格式，如'site.name'、'email.smtp_host'
- **config_value**: 配置值，支持各种数据类型的存储
- **default_value**: 默认值，用于配置重置和初始化

### 配置分类字段
- **group_name**: 配置分组，如'site'（站点设置）、'email'（邮件设置）
- **category**: 配置分类，如'basic'（基础设置）、'advanced'（高级设置）

### 数据类型字段
- **data_type**: 数据类型，用于值的解析和验证
- **value_format**: 值格式，更细粒度的格式定义

### 配置属性字段
- **is_system**: 系统配置标识，系统配置不允许删除
- **is_public**: 公开配置标识，公开配置可以被前端访问
- **is_encrypted**: 加密存储标识，敏感配置需要加密
- **is_required**: 必需配置标识，必需配置不能为空

### 显示控制字段
- **display_name**: 配置显示名称，用于管理界面
- **description**: 配置详细描述
- **placeholder**: 输入提示文本
- **help_text**: 详细的帮助说明

### 验证规则字段
- **validation_rules**: JSON格式的复杂验证规则
- **min_value/max_value**: 数值范围限制
- **min_length/max_length**: 字符串长度限制
- **allowed_values**: 枚举值限制

### 界面控制字段
- **input_type**: 输入控件类型，用于自动生成表单
- **sort_order**: 显示顺序
- **is_visible**: 是否在界面显示
- **is_editable**: 是否允许编辑

## 配置分组规范

### 系统核心配置
```sql
-- 站点基础配置
'site.name'                 -- 站点名称
'site.description'          -- 站点描述
'site.logo'                 -- 站点Logo
'site.favicon'              -- 站点图标
'site.timezone'             -- 默认时区
'site.language'             -- 默认语言

-- 系统运行配置
'system.debug_mode'         -- 调试模式
'system.maintenance_mode'   -- 维护模式
'system.max_upload_size'    -- 最大上传大小
'system.session_timeout'    -- 会话超时时间
'system.password_policy'    -- 密码策略
```

### 邮件配置
```sql
'email.smtp_host'           -- SMTP服务器
'email.smtp_port'           -- SMTP端口
'email.smtp_username'       -- SMTP用户名
'email.smtp_password'       -- SMTP密码（加密）
'email.smtp_encryption'     -- 加密方式
'email.from_address'        -- 发件人地址
'email.from_name'           -- 发件人名称
```

### 存储配置
```sql
'storage.driver'            -- 存储驱动
'storage.local_path'        -- 本地存储路径
'storage.s3_bucket'         -- S3存储桶
'storage.s3_region'         -- S3区域
'storage.s3_access_key'     -- S3访问密钥（加密）
'storage.s3_secret_key'     -- S3密钥（加密）
'storage.cdn_url'           -- CDN地址
```

## 预置配置数据

```sql
INSERT INTO sys_configs (config_key, config_value, default_value, group_name, category, data_type, display_name, description, is_system, is_public, input_type, sort_order) VALUES

-- 站点基础配置
('site.name', 'Shadcn Admin', 'Shadcn Admin', 'site', 'basic', 'string', '站点名称', '网站的名称，显示在页面标题和Logo旁边', TRUE, TRUE, 'text', 1),
('site.description', '基于Shadcn UI的现代化管理系统', '基于Shadcn UI的现代化管理系统', 'site', 'basic', 'string', '站点描述', '网站的描述信息，用于SEO和页面介绍', TRUE, TRUE, 'textarea', 2),
('site.logo', '/images/logo.png', '/images/logo.png', 'site', 'basic', 'string', '站点Logo', '网站Logo图片地址', TRUE, TRUE, 'image', 3),
('site.timezone', 'Asia/Shanghai', 'UTC', 'site', 'basic', 'string', '默认时区', '系统默认时区设置', TRUE, FALSE, 'select', 4),
('site.language', 'zh-CN', 'en-US', 'site', 'basic', 'string', '默认语言', '系统默认语言设置', TRUE, TRUE, 'select', 5),

-- 系统运行配置
('system.debug_mode', 'false', 'false', 'system', 'advanced', 'boolean', '调试模式', '是否启用调试模式，生产环境应关闭', TRUE, FALSE, 'switch', 10),
('system.maintenance_mode', 'false', 'false', 'system', 'advanced', 'boolean', '维护模式', '是否启用维护模式，启用后普通用户无法访问', TRUE, FALSE, 'switch', 11),
('system.max_upload_size', '10485760', '10485760', 'system', 'advanced', 'number', '最大上传大小', '文件上传的最大大小限制（字节）', TRUE, FALSE, 'number', 12),
('system.session_timeout', '7200', '7200', 'system', 'security', 'number', '会话超时时间', '用户会话的超时时间（秒）', TRUE, FALSE, 'number', 13),

-- 邮件配置
('email.smtp_host', '', '', 'email', 'basic', 'string', 'SMTP服务器', 'SMTP邮件服务器地址', TRUE, FALSE, 'text', 20),
('email.smtp_port', '587', '587', 'email', 'basic', 'number', 'SMTP端口', 'SMTP服务器端口号', TRUE, FALSE, 'number', 21),
('email.smtp_username', '', '', 'email', 'basic', 'string', 'SMTP用户名', 'SMTP服务器登录用户名', TRUE, FALSE, 'text', 22),
('email.smtp_password', '', '', 'email', 'basic', 'string', 'SMTP密码', 'SMTP服务器登录密码', TRUE, FALSE, 'password', 23),
('email.from_address', 'noreply@example.com', 'noreply@example.com', 'email', 'basic', 'string', '发件人地址', '系统邮件的发件人地址', TRUE, FALSE, 'email', 24),
('email.from_name', 'Shadcn Admin', 'Shadcn Admin', 'email', 'basic', 'string', '发件人名称', '系统邮件的发件人名称', TRUE, FALSE, 'text', 25);
```

## 常用查询

### 获取配置分组
```sql
SELECT 
    group_name,
    COUNT(*) as config_count,
    COUNT(CASE WHEN is_public = TRUE THEN 1 END) as public_count,
    COUNT(CASE WHEN is_required = TRUE THEN 1 END) as required_count
FROM sys_configs 
WHERE deleted_at IS NULL 
GROUP BY group_name 
ORDER BY group_name;
```

### 获取公开配置
```sql
SELECT config_key, config_value, data_type
FROM sys_configs 
WHERE is_public = TRUE 
    AND deleted_at IS NULL
ORDER BY group_name, sort_order;
```

### 获取配置管理界面数据
```sql
SELECT 
    id,
    config_key,
    config_value,
    default_value,
    group_name,
    category,
    data_type,
    display_name,
    description,
    placeholder,
    help_text,
    input_type,
    validation_rules,
    is_required,
    is_editable,
    sort_order
FROM sys_configs 
WHERE is_visible = TRUE 
    AND deleted_at IS NULL
ORDER BY group_name, sort_order;
```

### 配置变更历史
```sql
-- 需要配合配置变更日志表使用
SELECT 
    c.config_key,
    c.display_name,
    c.config_value as current_value,
    l.old_value,
    l.new_value,
    l.changed_at,
    u.username as changed_by
FROM sys_configs c
LEFT JOIN sys_config_logs l ON c.id = l.config_id
LEFT JOIN auth_users u ON l.changed_by = u.id
WHERE c.config_key = ?
ORDER BY l.changed_at DESC
LIMIT 10;
```

## 配置缓存策略

### Redis缓存键规范
```
config:{group_name}:{config_key}
config:public:*                    # 公开配置
config:system:*                    # 系统配置
```

### 缓存更新触发器
```sql
DELIMITER $$
CREATE TRIGGER update_config_cache
AFTER UPDATE ON sys_configs
FOR EACH ROW
BEGIN
    -- 更新缓存时间戳
    IF NEW.config_value != OLD.config_value THEN
        UPDATE sys_configs 
        SET last_cached_at = NULL 
        WHERE id = NEW.id;
    END IF;
END$$
DELIMITER ;
```

## 配置验证函数

### 配置值验证存储过程
```sql
DELIMITER $$
CREATE FUNCTION ValidateConfigValue(
    p_data_type VARCHAR(50),
    p_config_value TEXT,
    p_validation_rules JSON
) RETURNS BOOLEAN
READS SQL DATA
DETERMINISTIC
BEGIN
    DECLARE v_valid BOOLEAN DEFAULT TRUE;
    
    -- 基本数据类型验证
    CASE p_data_type
        WHEN 'number' THEN
            IF p_config_value REGEXP '^[0-9]+(\.[0-9]+)?$' = 0 THEN
                SET v_valid = FALSE;
            END IF;
        WHEN 'boolean' THEN
            IF p_config_value NOT IN ('true', 'false', '1', '0') THEN
                SET v_valid = FALSE;
            END IF;
        WHEN 'email' THEN
            IF p_config_value REGEXP '^[^@]+@[^@]+\.[^@]+$' = 0 THEN
                SET v_valid = FALSE;
            END IF;
        WHEN 'url' THEN
            IF p_config_value REGEXP '^https?://' = 0 THEN
                SET v_valid = FALSE;
            END IF;
    END CASE;
    
    -- 更多复杂验证规则可以在这里添加
    
    RETURN v_valid;
END$$
DELIMITER ;
```

## 维护建议

### 配置备份
1. **定期备份**：定期备份配置数据，特别是系统关键配置
2. **版本控制**：记录配置变更历史，支持配置回滚
3. **导入导出**：支持配置的批量导入和导出

### 性能优化
1. **缓存策略**：将常用配置缓存到Redis
2. **分组加载**：按分组批量加载配置
3. **懒加载**：按需加载非关键配置

### 安全建议
1. **敏感配置加密**：密码、密钥等敏感配置必须加密存储
2. **权限控制**：严格控制配置修改权限
3. **审计日志**：记录所有配置变更操作

## 扩展功能

### 配置变更日志表
```sql
CREATE TABLE sys_config_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    config_id BIGINT UNSIGNED NOT NULL,
    old_value TEXT NULL,
    new_value TEXT NULL,
    changed_by BIGINT UNSIGNED NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    change_reason VARCHAR(500) NULL,
    
    FOREIGN KEY (config_id) REFERENCES sys_configs(id) ON DELETE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES auth_users(id) ON DELETE SET NULL
);
```

### 配置模板
```sql
-- 可以扩展配置模板功能
ALTER TABLE sys_configs ADD COLUMN template_id BIGINT UNSIGNED NULL COMMENT '配置模板ID';
```

### 环境配置
```sql
-- 可以扩展多环境配置功能
ALTER TABLE sys_configs ADD COLUMN environment ENUM('development', 'testing', 'staging', 'production') DEFAULT 'production' COMMENT '配置环境';
```

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础配置管理功能
- **v1.1** (计划): 添加配置模板和批量操作功能
- **v1.2** (计划): 添加多环境配置和配置同步功能
