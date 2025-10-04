# auth_permissions - 权限表

## 表说明

系统权限定义表，存储系统中所有权限的详细信息，用于细粒度的权限控制。支持模块化权限管理和动态权限分配。

## 表结构

```sql
CREATE TABLE auth_permissions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '权限ID',
    name VARCHAR(100) NOT NULL UNIQUE COMMENT '权限名称，英文标识，如user.create',
    display_name VARCHAR(100) NOT NULL COMMENT '权限显示名称，如"创建用户"',
    description TEXT NULL COMMENT '权限描述，详细说明权限的作用和影响范围',
    
    -- 权限分类
    module VARCHAR(50) NOT NULL COMMENT '所属模块，如auth、cms、system',
    category VARCHAR(50) NULL COMMENT '权限分类，如management、operation、view',
    action VARCHAR(50) NOT NULL COMMENT '操作类型，如create、read、update、delete',
    resource VARCHAR(100) NULL COMMENT '资源标识，具体的资源对象',
    
    -- 权限属性
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统内置权限，系统权限不可删除',
    is_menu BOOLEAN DEFAULT FALSE COMMENT '是否菜单权限，用于控制菜单显示',
    is_api BOOLEAN DEFAULT TRUE COMMENT '是否API权限，用于控制接口访问',
    
    -- 权限级别
    level ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium' COMMENT '权限级别：low-低，medium-中，high-高，critical-关键',
    risk_level TINYINT UNSIGNED DEFAULT 1 COMMENT '风险等级，1-5级，5为最高风险',
    
    -- 权限控制
    requires_approval BOOLEAN DEFAULT FALSE COMMENT '是否需要审批，高风险权限需要审批',
    max_grant_count INT UNSIGNED NULL COMMENT '最大授权数量，NULL表示无限制',
    grant_count INT UNSIGNED DEFAULT 0 COMMENT '当前授权数量统计',
    
    -- 权限路径和规则
    path_pattern VARCHAR(200) NULL COMMENT '路径模式，用于URL权限匹配',
    method_pattern VARCHAR(50) NULL COMMENT '方法模式，如GET、POST、PUT、DELETE',
    condition_rules JSON NULL COMMENT '条件规则，复杂权限判断条件',
    
    -- 显示控制
    sort_order INT DEFAULT 0 COMMENT '排序顺序，同模块内的显示顺序',
    icon VARCHAR(50) NULL COMMENT '权限图标，用于界面显示',
    color VARCHAR(7) NULL COMMENT '权限颜色标识',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间，软删除',
    
    -- 索引
    INDEX idx_name (name),
    INDEX idx_module (module),
    INDEX idx_category (category),
    INDEX idx_action (action),
    INDEX idx_resource (resource),
    INDEX idx_is_system (is_system),
    INDEX idx_is_menu (is_menu),
    INDEX idx_is_api (is_api),
    INDEX idx_level (level),
    INDEX idx_module_action (module, action),
    INDEX idx_module_resource (module, resource),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at),
    INDEX idx_sort_order (sort_order)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统权限表';
```

## 字段详细说明

### 基本信息字段
- **name**: 权限英文标识，采用模块.操作格式，如'user.create'、'article.delete'
- **display_name**: 权限中文显示名称，用于界面显示
- **description**: 权限详细描述，说明权限的具体作用和影响范围

### 权限分类字段
- **module**: 所属功能模块，如'auth'、'cms'、'system'
- **category**: 权限分类，如'management'（管理类）、'operation'（操作类）、'view'（查看类）
- **action**: 具体操作类型，遵循CRUD模式：create、read、update、delete
- **resource**: 资源标识，具体的操作对象，如'user'、'article'、'config'

### 权限属性字段
- **is_system**: 系统内置权限标识，系统权限不允许删除
- **is_menu**: 菜单权限标识，用于控制菜单项的显示和隐藏
- **is_api**: API权限标识，用于控制接口的访问权限

### 权限级别字段
- **level**: 权限级别，用于权限分级管理和风险控制
- **risk_level**: 数值化的风险等级，便于程序判断和排序
- **requires_approval**: 是否需要审批，高风险权限分配需要审批流程

### 权限控制字段
- **max_grant_count**: 最大授权数量限制，控制权限的分配范围
- **grant_count**: 当前授权数量统计，冗余字段，提高查询性能

### 权限匹配字段
- **path_pattern**: URL路径模式，支持通配符匹配
- **method_pattern**: HTTP方法模式，支持多种请求方法
- **condition_rules**: JSON格式的复杂条件规则

## 权限命名规范

### 命名格式
```
{module}.{resource}.{action}
```

### 示例权限名称
```sql
-- 用户管理权限
'auth.user.create'          -- 创建用户
'auth.user.read'            -- 查看用户
'auth.user.update'          -- 更新用户
'auth.user.delete'          -- 删除用户
'auth.user.list'            -- 用户列表
'auth.user.export'          -- 导出用户

-- 角色管理权限
'auth.role.create'          -- 创建角色
'auth.role.assign'          -- 分配角色
'auth.role.revoke'          -- 撤销角色

-- 系统管理权限
'system.config.read'        -- 查看配置
'system.config.update'      -- 修改配置
'system.log.read'           -- 查看日志
'system.log.delete'         -- 删除日志

-- 内容管理权限
'cms.article.create'        -- 创建文章
'cms.article.publish'       -- 发布文章
'cms.article.moderate'      -- 审核文章
```

## 预置权限数据

```sql
INSERT INTO auth_permissions (name, display_name, description, module, category, action, resource, is_system, is_menu, level, sort_order) VALUES

-- 用户管理权限
('auth.user.create', '创建用户', '创建新的系统用户账户', 'auth', 'management', 'create', 'user', TRUE, FALSE, 'medium', 1),
('auth.user.read', '查看用户', '查看用户基本信息和详情', 'auth', 'view', 'read', 'user', TRUE, TRUE, 'low', 2),
('auth.user.update', '编辑用户', '修改用户信息和状态', 'auth', 'management', 'update', 'user', TRUE, FALSE, 'medium', 3),
('auth.user.delete', '删除用户', '删除用户账户（软删除）', 'auth', 'management', 'delete', 'user', TRUE, FALSE, 'high', 4),
('auth.user.list', '用户列表', '查看系统用户列表', 'auth', 'view', 'list', 'user', TRUE, TRUE, 'low', 5),

-- 角色管理权限
('auth.role.create', '创建角色', '创建新的系统角色', 'auth', 'management', 'create', 'role', TRUE, FALSE, 'high', 10),
('auth.role.read', '查看角色', '查看角色信息和权限', 'auth', 'view', 'read', 'role', TRUE, TRUE, 'low', 11),
('auth.role.update', '编辑角色', '修改角色信息和权限', 'auth', 'management', 'update', 'role', TRUE, FALSE, 'high', 12),
('auth.role.delete', '删除角色', '删除系统角色', 'auth', 'management', 'delete', 'role', TRUE, FALSE, 'critical', 13),
('auth.role.assign', '分配角色', '为用户分配角色', 'auth', 'operation', 'assign', 'role', TRUE, FALSE, 'medium', 14),

-- 权限管理权限
('auth.permission.read', '查看权限', '查看系统权限列表', 'auth', 'view', 'read', 'permission', TRUE, TRUE, 'low', 20),
('auth.permission.assign', '分配权限', '为角色分配权限', 'auth', 'operation', 'assign', 'permission', TRUE, FALSE, 'critical', 21),

-- 系统配置权限
('system.config.read', '查看配置', '查看系统配置信息', 'system', 'view', 'read', 'config', TRUE, TRUE, 'low', 30),
('system.config.update', '修改配置', '修改系统配置参数', 'system', 'management', 'update', 'config', TRUE, FALSE, 'critical', 31),

-- 系统日志权限
('system.log.read', '查看日志', '查看系统操作日志', 'system', 'view', 'read', 'log', TRUE, TRUE, 'low', 40),
('system.log.delete', '删除日志', '删除系统日志记录', 'system', 'management', 'delete', 'log', TRUE, FALSE, 'medium', 41),

-- 菜单管理权限
('system.menu.read', '查看菜单', '查看系统菜单配置', 'system', 'view', 'read', 'menu', TRUE, TRUE, 'low', 50),
('system.menu.update', '编辑菜单', '修改系统菜单结构', 'system', 'management', 'update', 'menu', TRUE, FALSE, 'high', 51);
```

## 关联关系

### 多对多关系
- **auth_permissions** ↔ **auth_roles** (通过auth_role_permissions关联表)

### 一对多关系
- **auth_permissions** → **auth_role_permissions** (一个权限可以分配给多个角色)

## 常用查询

### 获取模块权限列表
```sql
SELECT 
    module,
    COUNT(*) as permission_count,
    COUNT(CASE WHEN is_menu = TRUE THEN 1 END) as menu_permission_count,
    COUNT(CASE WHEN is_api = TRUE THEN 1 END) as api_permission_count
FROM auth_permissions 
WHERE deleted_at IS NULL 
GROUP BY module 
ORDER BY module;
```

### 获取用户所有权限
```sql
SELECT DISTINCT p.name, p.display_name, p.module, p.action, p.resource
FROM auth_permissions p
INNER JOIN auth_role_permissions rp ON p.id = rp.permission_id
INNER JOIN auth_user_roles ur ON rp.role_id = ur.role_id
WHERE ur.user_id = ? 
    AND p.deleted_at IS NULL
ORDER BY p.module, p.sort_order;
```

### 获取角色权限树
```sql
SELECT 
    p.module,
    p.category,
    p.name,
    p.display_name,
    p.level,
    CASE WHEN rp.permission_id IS NOT NULL THEN TRUE ELSE FALSE END as has_permission
FROM auth_permissions p
LEFT JOIN auth_role_permissions rp ON p.id = rp.permission_id AND rp.role_id = ?
WHERE p.deleted_at IS NULL
ORDER BY p.module, p.category, p.sort_order;
```

### 权限使用统计
```sql
SELECT 
    p.name,
    p.display_name,
    p.module,
    COUNT(rp.role_id) as role_count,
    COUNT(DISTINCT ur.user_id) as user_count
FROM auth_permissions p
LEFT JOIN auth_role_permissions rp ON p.id = rp.permission_id
LEFT JOIN auth_user_roles ur ON rp.role_id = ur.role_id
WHERE p.deleted_at IS NULL
GROUP BY p.id
ORDER BY user_count DESC, role_count DESC;
```

## 权限验证示例

### API权限验证
```sql
-- 检查用户是否有特定API权限
SELECT COUNT(*) > 0 as has_permission
FROM auth_permissions p
INNER JOIN auth_role_permissions rp ON p.id = rp.permission_id
INNER JOIN auth_user_roles ur ON rp.role_id = ur.role_id
INNER JOIN auth_users u ON ur.user_id = u.id
WHERE u.id = ? 
    AND p.name = ?
    AND p.is_api = TRUE
    AND u.status = 'active'
    AND p.deleted_at IS NULL;
```

### 菜单权限验证
```sql
-- 获取用户可访问的菜单权限
SELECT DISTINCT p.name, p.display_name, p.module
FROM auth_permissions p
INNER JOIN auth_role_permissions rp ON p.id = rp.permission_id
INNER JOIN auth_user_roles ur ON rp.role_id = ur.role_id
WHERE ur.user_id = ? 
    AND p.is_menu = TRUE
    AND p.deleted_at IS NULL
ORDER BY p.module, p.sort_order;
```

## 维护建议

### 权限清理
1. **未使用权限**：定期清理未分配给任何角色的权限
2. **重复权限**：检查和合并功能重复的权限
3. **过期权限**：清理已废弃功能的相关权限

### 性能优化
1. **权限缓存**：将用户权限信息缓存到Redis
2. **索引优化**：根据查询模式优化索引结构
3. **分区策略**：按模块对权限表进行分区

### 安全建议
1. **权限审计**：定期审计高风险权限的分配情况
2. **最小权限原则**：遵循最小权限原则分配权限
3. **权限变更记录**：记录所有权限变更的审计日志

## 扩展功能

### 权限依赖关系
```sql
-- 可以扩展权限依赖功能
CREATE TABLE auth_permission_dependencies (
    permission_id BIGINT UNSIGNED NOT NULL,
    depends_on_permission_id BIGINT UNSIGNED NOT NULL,
    PRIMARY KEY (permission_id, depends_on_permission_id)
);
```

### 权限有效期
```sql
-- 可以扩展权限有效期功能
ALTER TABLE auth_permissions ADD COLUMN expires_at TIMESTAMP NULL COMMENT '权限过期时间';
```

### 权限标签
```sql
-- 可以扩展权限标签功能
ALTER TABLE auth_permissions ADD COLUMN tags JSON NULL COMMENT '权限标签，JSON格式';
```

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础权限管理功能
- **v1.1** (计划): 添加权限依赖和条件权限功能
- **v1.2** (计划): 添加权限有效期和动态权限功能
