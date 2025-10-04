# auth_roles - 角色表

## 表说明

系统角色定义表，存储系统中所有角色的基本信息，用于权限管理和用户分组。支持层级角色和动态权限分配。

## 表结构

```sql
CREATE TABLE auth_roles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '角色ID',
    name VARCHAR(50) NOT NULL UNIQUE COMMENT '角色名称，英文标识，如admin、manager',
    display_name VARCHAR(100) NOT NULL COMMENT '角色显示名称，如"系统管理员"',
    description TEXT NULL COMMENT '角色描述，详细说明角色职责和权限范围',
    
    -- 层级关系
    parent_id BIGINT UNSIGNED NULL COMMENT '父角色ID，支持角色层级',
    level TINYINT UNSIGNED DEFAULT 1 COMMENT '角色层级，1为顶级角色',
    path VARCHAR(500) NULL COMMENT '角色路径，如"/1/2/3/"，便于查询子角色',
    
    -- 角色属性
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统内置角色，系统角色不可删除',
    is_default BOOLEAN DEFAULT FALSE COMMENT '是否默认角色，新用户自动分配',
    is_active BOOLEAN DEFAULT TRUE COMMENT '是否启用，禁用后该角色用户无法登录',
    
    -- 排序和显示
    sort_order INT DEFAULT 0 COMMENT '排序顺序，数字越小越靠前',
    color VARCHAR(7) NULL COMMENT '角色标识颜色，十六进制颜色值',
    icon VARCHAR(50) NULL COMMENT '角色图标，图标名称或类名',
    
    -- 权限控制
    max_users INT UNSIGNED NULL COMMENT '最大用户数限制，NULL表示无限制',
    permissions_count INT UNSIGNED DEFAULT 0 COMMENT '权限数量统计，冗余字段',
    users_count INT UNSIGNED DEFAULT 0 COMMENT '用户数量统计，冗余字段',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间，软删除',
    
    -- 索引
    INDEX idx_name (name),
    INDEX idx_parent_id (parent_id),
    INDEX idx_level (level),
    INDEX idx_is_system (is_system),
    INDEX idx_is_active (is_active),
    INDEX idx_sort_order (sort_order),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at),
    
    -- 外键约束
    FOREIGN KEY (parent_id) REFERENCES auth_roles(id) ON DELETE SET NULL
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统角色表';
```

## 字段详细说明

### 基本信息字段
- **name**: 角色英文标识，用于代码中的角色判断，如'admin'、'manager'
- **display_name**: 角色中文显示名称，用于界面显示
- **description**: 角色详细描述，说明角色的职责和权限范围

### 层级关系字段
- **parent_id**: 父角色ID，支持角色继承，子角色继承父角色权限
- **level**: 角色层级深度，便于层级查询和权限计算
- **path**: 角色路径，存储从根到当前角色的完整路径

### 角色属性字段
- **is_system**: 系统内置角色标识，系统角色不允许删除和修改核心属性
- **is_default**: 默认角色标识，新注册用户自动分配此角色
- **is_active**: 角色启用状态，禁用后该角色的用户无法正常使用系统

### 显示控制字段
- **sort_order**: 排序权重，用于角色列表的显示顺序
- **color**: 角色标识颜色，用于界面中的角色标签显示
- **icon**: 角色图标，用于界面美化和快速识别

### 统计字段
- **max_users**: 角色最大用户数限制，用于控制角色分配
- **permissions_count**: 权限数量统计，冗余字段，提高查询性能
- **users_count**: 用户数量统计，冗余字段，便于统计展示

## 索引说明

### 唯一索引
- **UNIQUE KEY (name)**: 角色名称唯一索引，确保角色标识唯一

### 查询索引
- **idx_parent_id**: 父角色索引，用于层级查询
- **idx_level**: 层级索引，用于按层级筛选
- **idx_is_system**: 系统角色索引，区分系统角色和自定义角色
- **idx_is_active**: 活跃状态索引，筛选可用角色
- **idx_sort_order**: 排序索引，用于角色列表排序

## 业务规则

### 角色层级规则
1. **层级深度限制**：最多支持5级角色层级
2. **权限继承**：子角色自动继承父角色的所有权限
3. **循环引用检查**：不允许创建循环引用的角色关系

### 系统角色规则
1. **内置角色保护**：系统角色不可删除，核心属性不可修改
2. **默认角色唯一**：同时只能有一个默认角色
3. **超级管理员**：至少保留一个超级管理员角色

### 用户分配规则
1. **最大用户数限制**：检查角色用户数是否超过限制
2. **角色状态检查**：只能分配启用状态的角色
3. **权限验证**：分配角色需要相应的管理权限

## 预置角色数据

```sql
INSERT INTO auth_roles (name, display_name, description, is_system, is_default, sort_order, color, icon) VALUES
('super_admin', '超级管理员', '系统最高权限管理员，拥有所有系统权限', TRUE, FALSE, 1, '#FF0000', 'Crown'),
('admin', '系统管理员', '系统管理员，拥有大部分系统管理权限', TRUE, FALSE, 2, '#FF6B35', 'Shield'),
('manager', '部门经理', '部门管理员，拥有部门内的管理权限', TRUE, FALSE, 3, '#F7931E', 'Users'),
('editor', '内容编辑', '内容编辑员，负责内容的创建和编辑', TRUE, FALSE, 4, '#FFD23F', 'Edit'),
('user', '普通用户', '系统普通用户，拥有基础功能权限', TRUE, TRUE, 5, '#06FFA5', 'User');
```

## 关联关系

### 自关联关系
- **auth_roles** → **auth_roles** (父子角色关系)

### 一对多关系
- **auth_roles** → **auth_user_roles** (一个角色可以分配给多个用户)
- **auth_roles** → **auth_role_permissions** (一个角色可以拥有多个权限)

## 常用查询

### 获取所有活跃角色
```sql
SELECT id, name, display_name, description, sort_order
FROM auth_roles 
WHERE is_active = TRUE 
    AND deleted_at IS NULL 
ORDER BY sort_order ASC;
```

### 获取角色层级树
```sql
SELECT 
    r1.id,
    r1.name,
    r1.display_name,
    r1.level,
    r1.parent_id,
    r2.name as parent_name
FROM auth_roles r1
LEFT JOIN auth_roles r2 ON r1.parent_id = r2.id
WHERE r1.deleted_at IS NULL
ORDER BY r1.level ASC, r1.sort_order ASC;
```

### 获取用户角色统计
```sql
SELECT 
    r.id,
    r.name,
    r.display_name,
    COUNT(ur.user_id) as user_count,
    r.max_users
FROM auth_roles r
LEFT JOIN auth_user_roles ur ON r.id = ur.role_id
WHERE r.deleted_at IS NULL
GROUP BY r.id
ORDER BY user_count DESC;
```

### 获取角色权限统计
```sql
SELECT 
    r.id,
    r.name,
    r.display_name,
    COUNT(rp.permission_id) as permission_count
FROM auth_roles r
LEFT JOIN auth_role_permissions rp ON r.id = rp.role_id
WHERE r.deleted_at IS NULL
GROUP BY r.id
ORDER BY permission_count DESC;
```

## 触发器示例

### 更新统计字段触发器
```sql
-- 更新用户数量统计
DELIMITER $$
CREATE TRIGGER update_role_users_count 
AFTER INSERT ON auth_user_roles
FOR EACH ROW
BEGIN
    UPDATE auth_roles 
    SET users_count = (
        SELECT COUNT(*) FROM auth_user_roles 
        WHERE role_id = NEW.role_id
    )
    WHERE id = NEW.role_id;
END$$

CREATE TRIGGER update_role_users_count_delete
AFTER DELETE ON auth_user_roles
FOR EACH ROW
BEGIN
    UPDATE auth_roles 
    SET users_count = (
        SELECT COUNT(*) FROM auth_user_roles 
        WHERE role_id = OLD.role_id
    )
    WHERE id = OLD.role_id;
END$$
DELIMITER ;
```

## 维护建议

### 定期维护
1. **统计字段同步**：定期同步users_count和permissions_count字段
2. **层级路径更新**：角色层级变更时更新path字段
3. **无效角色清理**：清理长期未使用的自定义角色

### 性能优化
1. **索引优化**：根据查询模式优化索引结构
2. **缓存策略**：角色信息适合Redis缓存
3. **分页查询**：大量角色时使用分页查询

### 安全建议
1. **权限检查**：角色操作需要严格的权限验证
2. **审计日志**：记录角色的创建、修改、删除操作
3. **备份策略**：定期备份角色配置数据

## 扩展功能

### 角色模板
```sql
-- 可以扩展角色模板功能
ALTER TABLE auth_roles ADD COLUMN template_id BIGINT UNSIGNED NULL COMMENT '角色模板ID';
```

### 角色有效期
```sql
-- 可以扩展角色有效期功能
ALTER TABLE auth_roles ADD COLUMN expires_at TIMESTAMP NULL COMMENT '角色过期时间';
```

### 角色标签
```sql
-- 可以扩展角色标签功能
ALTER TABLE auth_roles ADD COLUMN tags JSON NULL COMMENT '角色标签，JSON格式';
```

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础角色管理功能
- **v1.1** (计划): 添加角色模板和批量操作功能
- **v1.2** (计划): 添加角色有效期和动态权限功能
