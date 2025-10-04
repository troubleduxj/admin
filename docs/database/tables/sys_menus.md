# sys_menus - 系统菜单表

## 表说明

系统菜单配置表，存储系统导航菜单的层级结构和配置信息。支持动态菜单生成、权限控制和多级菜单结构。

## 表结构

```sql
CREATE TABLE sys_menus (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '菜单ID',
    
    -- 基本信息
    name VARCHAR(100) NOT NULL COMMENT '菜单名称，英文标识，如user_management',
    title VARCHAR(100) NOT NULL COMMENT '菜单标题，显示名称',
    description TEXT NULL COMMENT '菜单描述，详细说明菜单功能',
    
    -- 层级关系
    parent_id BIGINT UNSIGNED NULL COMMENT '父菜单ID，NULL表示顶级菜单',
    level TINYINT UNSIGNED DEFAULT 1 COMMENT '菜单层级，1为顶级菜单',
    path VARCHAR(500) NULL COMMENT '菜单路径，如"/1/2/3/"，便于查询子菜单',
    
    -- 路由信息
    route_path VARCHAR(200) NULL COMMENT '路由路径，如/users、/settings/profile',
    route_name VARCHAR(100) NULL COMMENT '路由名称，用于路由跳转',
    component VARCHAR(200) NULL COMMENT '组件路径，如@/pages/users/index.vue',
    redirect VARCHAR(200) NULL COMMENT '重定向路径，用于菜单重定向',
    
    -- 显示控制
    icon VARCHAR(50) NULL COMMENT '菜单图标，图标名称或类名',
    sort_order INT DEFAULT 0 COMMENT '排序顺序，数字越小越靠前',
    is_visible BOOLEAN DEFAULT TRUE COMMENT '是否可见，控制菜单是否显示',
    is_enabled BOOLEAN DEFAULT TRUE COMMENT '是否启用，禁用后无法访问',
    
    -- 菜单类型
    menu_type ENUM('menu', 'button', 'link', 'iframe', 'external') DEFAULT 'menu' COMMENT '菜单类型：menu-菜单，button-按钮，link-链接，iframe-内嵌页面，external-外部链接',
    target VARCHAR(20) DEFAULT '_self' COMMENT '打开方式：_self-当前窗口，_blank-新窗口',
    
    -- 权限控制
    permission_key VARCHAR(100) NULL COMMENT '权限标识，关联权限表',
    roles JSON NULL COMMENT '允许访问的角色列表，JSON数组格式',
    is_public BOOLEAN DEFAULT FALSE COMMENT '是否公开菜单，公开菜单无需权限验证',
    
    -- 菜单属性
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统菜单，系统菜单不可删除',
    is_cached BOOLEAN DEFAULT FALSE COMMENT '是否缓存页面，用于路由缓存',
    is_affix BOOLEAN DEFAULT FALSE COMMENT '是否固定标签，固定标签不可关闭',
    is_breadcrumb BOOLEAN DEFAULT TRUE COMMENT '是否显示面包屑',
    
    -- 外部链接
    external_url VARCHAR(500) NULL COMMENT '外部链接地址，菜单类型为external时使用',
    iframe_url VARCHAR(500) NULL COMMENT '内嵌页面地址，菜单类型为iframe时使用',
    
    -- 元数据
    meta JSON NULL COMMENT '菜单元数据，JSON格式，存储额外配置信息',
    tags JSON NULL COMMENT '菜单标签，JSON数组格式，用于分类和搜索',
    
    -- 统计信息
    click_count INT UNSIGNED DEFAULT 0 COMMENT '点击次数统计',
    last_accessed_at TIMESTAMP NULL COMMENT '最后访问时间',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间，软删除',
    
    -- 索引
    INDEX idx_name (name),
    INDEX idx_parent_id (parent_id),
    INDEX idx_level (level),
    INDEX idx_route_path (route_path),
    INDEX idx_route_name (route_name),
    INDEX idx_permission_key (permission_key),
    INDEX idx_menu_type (menu_type),
    INDEX idx_is_visible (is_visible),
    INDEX idx_is_enabled (is_enabled),
    INDEX idx_is_system (is_system),
    INDEX idx_is_public (is_public),
    INDEX idx_sort_order (sort_order),
    INDEX idx_parent_sort (parent_id, sort_order),
    INDEX idx_level_sort (level, sort_order),
    INDEX idx_created_at (created_at),
    INDEX idx_deleted_at (deleted_at),
    
    -- 外键约束
    FOREIGN KEY (parent_id) REFERENCES sys_menus(id) ON DELETE CASCADE
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统菜单表';
```

## 字段详细说明

### 基本信息字段
- **name**: 菜单英文标识，用于代码中的菜单识别
- **title**: 菜单显示标题，支持多语言
- **description**: 菜单功能描述

### 层级关系字段
- **parent_id**: 父菜单ID，构建菜单树形结构
- **level**: 菜单层级深度，便于层级查询
- **path**: 菜单路径，存储从根到当前菜单的完整路径

### 路由信息字段
- **route_path**: 前端路由路径，用于页面跳转
- **route_name**: 路由名称，用于命名路由
- **component**: 组件文件路径，用于动态加载组件
- **redirect**: 重定向路径，用于菜单重定向

### 显示控制字段
- **icon**: 菜单图标，支持图标库或自定义图标
- **sort_order**: 排序权重，控制菜单显示顺序
- **is_visible**: 可见性控制，隐藏菜单但保留权限
- **is_enabled**: 启用状态，禁用后无法访问

### 菜单类型字段
- **menu_type**: 菜单类型，支持多种菜单形式
- **target**: 链接打开方式，控制页面打开行为

### 权限控制字段
- **permission_key**: 权限标识，关联权限系统
- **roles**: 角色列表，JSON格式存储允许访问的角色
- **is_public**: 公开菜单标识，无需权限验证

### 菜单属性字段
- **is_system**: 系统菜单标识，系统菜单不可删除
- **is_cached**: 页面缓存标识，用于路由缓存优化
- **is_affix**: 固定标签标识，固定标签不可关闭
- **is_breadcrumb**: 面包屑显示控制

### 外部链接字段
- **external_url**: 外部链接地址
- **iframe_url**: 内嵌页面地址

### 元数据字段
- **meta**: JSON格式的元数据，存储额外配置
- **tags**: 菜单标签，用于分类和搜索

## 预置菜单数据

```sql
INSERT INTO sys_menus (name, title, description, parent_id, level, route_path, component, icon, sort_order, menu_type, permission_key, is_system) VALUES

-- 顶级菜单
(1, 'dashboard', '工作台', '仪表盘和数据概览', NULL, 1, '/dashboard', '@/pages/dashboard/index.vue', 'LayoutDashboard', 1, 'menu', 'dashboard.view', TRUE),
(2, 'user_management', '用户管理', '用户和权限管理', NULL, 1, '/users', NULL, 'Users', 2, 'menu', NULL, TRUE),
(3, 'content_management', '内容管理', '内容和媒体管理', NULL, 1, '/content', NULL, 'FileText', 3, 'menu', NULL, TRUE),
(4, 'system_management', '系统管理', '系统配置和维护', NULL, 1, '/system', NULL, 'Settings', 4, 'menu', NULL, TRUE),

-- 用户管理子菜单
(5, 'user_list', '用户列表', '查看和管理用户', 2, 2, '/users/list', '@/pages/users/list.vue', 'UserCheck', 1, 'menu', 'auth.user.read', TRUE),
(6, 'role_management', '角色管理', '管理系统角色', 2, 2, '/users/roles', '@/pages/users/roles.vue', 'Shield', 2, 'menu', 'auth.role.read', TRUE),
(7, 'permission_management', '权限管理', '管理系统权限', 2, 2, '/users/permissions', '@/pages/users/permissions.vue', 'Lock', 3, 'menu', 'auth.permission.read', TRUE),

-- 内容管理子菜单
(8, 'article_list', '文章管理', '管理文章内容', 3, 2, '/content/articles', '@/pages/content/articles.vue', 'FileText', 1, 'menu', 'cms.article.read', TRUE),
(9, 'media_library', '媒体库', '管理媒体文件', 3, 2, '/content/media', '@/pages/content/media.vue', 'Image', 2, 'menu', 'cms.media.read', TRUE),
(10, 'category_management', '分类管理', '管理内容分类', 3, 2, '/content/categories', '@/pages/content/categories.vue', 'Folder', 3, 'menu', 'cms.category.read', TRUE),

-- 系统管理子菜单
(11, 'system_config', '系统配置', '系统参数配置', 4, 2, '/system/config', '@/pages/system/config.vue', 'Settings', 1, 'menu', 'system.config.read', TRUE),
(12, 'menu_management', '菜单管理', '管理系统菜单', 4, 2, '/system/menus', '@/pages/system/menus.vue', 'Menu', 2, 'menu', 'system.menu.read', TRUE),
(13, 'system_logs', '系统日志', '查看系统日志', 4, 2, '/system/logs', '@/pages/system/logs.vue', 'Activity', 3, 'menu', 'system.log.read', TRUE),
(14, 'system_monitor', '系统监控', '系统运行监控', 4, 2, '/system/monitor', '@/pages/system/monitor.vue', 'Monitor', 4, 'menu', 'system.monitor.read', TRUE),

-- 操作按钮
(15, 'user_create', '创建用户', '创建新用户按钮', 5, 3, NULL, NULL, 'UserPlus', 1, 'button', 'auth.user.create', TRUE),
(16, 'user_edit', '编辑用户', '编辑用户按钮', 5, 3, NULL, NULL, 'Edit', 2, 'button', 'auth.user.update', TRUE),
(17, 'user_delete', '删除用户', '删除用户按钮', 5, 3, NULL, NULL, 'Trash2', 3, 'button', 'auth.user.delete', TRUE),

-- 外部链接
(18, 'help_docs', '帮助文档', '在线帮助文档', NULL, 1, NULL, NULL, 'HelpCircle', 99, 'external', NULL, TRUE),
(19, 'api_docs', 'API文档', 'API接口文档', NULL, 1, NULL, NULL, 'Book', 100, 'external', NULL, TRUE);

-- 更新路径字段
UPDATE sys_menus SET path = CONCAT('/', id, '/') WHERE parent_id IS NULL;
UPDATE sys_menus SET path = CONCAT('/', parent_id, '/', id, '/') WHERE parent_id IS NOT NULL AND level = 2;
UPDATE sys_menus SET path = CONCAT((SELECT path FROM (SELECT * FROM sys_menus) AS temp WHERE temp.id = sys_menus.parent_id), id, '/') WHERE level > 2;

-- 设置外部链接URL
UPDATE sys_menus SET external_url = 'https://docs.example.com' WHERE name = 'help_docs';
UPDATE sys_menus SET external_url = 'https://api.example.com/docs' WHERE name = 'api_docs';
```

## 常用查询

### 获取用户菜单树
```sql
WITH RECURSIVE menu_tree AS (
    -- 获取顶级菜单
    SELECT 
        m.id, m.name, m.title, m.parent_id, m.level, m.route_path,
        m.component, m.icon, m.sort_order, m.menu_type, m.permission_key,
        m.is_visible, m.is_enabled, m.target, m.external_url,
        CAST(m.id AS CHAR(1000)) as path_ids
    FROM sys_menus m
    WHERE m.parent_id IS NULL 
        AND m.is_visible = TRUE 
        AND m.is_enabled = TRUE
        AND m.deleted_at IS NULL
    
    UNION ALL
    
    -- 递归获取子菜单
    SELECT 
        m.id, m.name, m.title, m.parent_id, m.level, m.route_path,
        m.component, m.icon, m.sort_order, m.menu_type, m.permission_key,
        m.is_visible, m.is_enabled, m.target, m.external_url,
        CONCAT(mt.path_ids, ',', m.id)
    FROM sys_menus m
    INNER JOIN menu_tree mt ON m.parent_id = mt.id
    WHERE m.is_visible = TRUE 
        AND m.is_enabled = TRUE
        AND m.deleted_at IS NULL
)
SELECT * FROM menu_tree ORDER BY level, sort_order;
```

### 获取用户权限菜单
```sql
SELECT DISTINCT 
    m.id, m.name, m.title, m.parent_id, m.level, m.route_path,
    m.component, m.icon, m.sort_order, m.menu_type
FROM sys_menus m
LEFT JOIN auth_permissions p ON m.permission_key = p.name
LEFT JOIN auth_role_permissions rp ON p.id = rp.permission_id
LEFT JOIN auth_user_roles ur ON rp.role_id = ur.role_id
WHERE (
    m.is_public = TRUE 
    OR ur.user_id = ?
    OR m.permission_key IS NULL
)
    AND m.is_visible = TRUE
    AND m.is_enabled = TRUE
    AND m.deleted_at IS NULL
ORDER BY m.level, m.sort_order;
```

### 菜单使用统计
```sql
SELECT 
    m.id,
    m.name,
    m.title,
    m.click_count,
    m.last_accessed_at,
    COUNT(l.id) as recent_access_count
FROM sys_menus m
LEFT JOIN sys_logs l ON l.resource_type = 'menu' 
    AND l.resource_id = CAST(m.id AS CHAR)
    AND l.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
WHERE m.menu_type = 'menu'
    AND m.deleted_at IS NULL
GROUP BY m.id
ORDER BY recent_access_count DESC, m.click_count DESC;
```

### 菜单权限检查
```sql
-- 检查用户是否有菜单访问权限
SELECT COUNT(*) > 0 as has_permission
FROM sys_menus m
LEFT JOIN auth_permissions p ON m.permission_key = p.name
LEFT JOIN auth_role_permissions rp ON p.id = rp.permission_id
LEFT JOIN auth_user_roles ur ON rp.role_id = ur.role_id
WHERE m.id = ?
    AND (
        m.is_public = TRUE 
        OR ur.user_id = ?
        OR m.permission_key IS NULL
    )
    AND m.is_enabled = TRUE
    AND m.deleted_at IS NULL;
```

## 菜单缓存策略

### Redis缓存键规范
```
menu:tree:all                      # 完整菜单树
menu:tree:user:{user_id}           # 用户菜单树
menu:permissions:{menu_id}         # 菜单权限信息
menu:routes:all                    # 路由信息
```

### 缓存更新触发器
```sql
DELIMITER $$
CREATE TRIGGER update_menu_cache
AFTER UPDATE ON sys_menus
FOR EACH ROW
BEGIN
    -- 菜单信息变更时，清除相关缓存
    IF (NEW.title != OLD.title 
        OR NEW.route_path != OLD.route_path 
        OR NEW.is_visible != OLD.is_visible 
        OR NEW.is_enabled != OLD.is_enabled
        OR NEW.permission_key != OLD.permission_key) THEN
        
        -- 这里可以调用存储过程或者通过应用程序清除缓存
        -- 实际实现中，通常通过应用程序监听数据库变更事件
        INSERT INTO sys_cache_invalidation (cache_key, created_at) 
        VALUES ('menu:*', NOW());
    END IF;
END$$
DELIMITER ;
```

## 菜单同步功能

### 菜单导入导出
```sql
-- 导出菜单配置
SELECT 
    name, title, description, parent_id, level, route_path, component,
    icon, sort_order, menu_type, permission_key, is_visible, is_enabled,
    is_public, is_cached, is_affix, external_url, meta, tags
FROM sys_menus 
WHERE deleted_at IS NULL
ORDER BY level, sort_order;

-- 菜单配置备份表
CREATE TABLE sys_menu_backups (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    backup_name VARCHAR(100) NOT NULL,
    menu_data JSON NOT NULL,
    created_by BIGINT UNSIGNED NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (created_by) REFERENCES auth_users(id) ON DELETE SET NULL
);
```

## 维护建议

### 菜单优化
1. **层级控制**：建议菜单层级不超过4级
2. **权限粒度**：合理设置菜单权限粒度
3. **缓存策略**：菜单数据适合长期缓存
4. **路由优化**：优化路由结构，提高页面加载速度

### 性能优化
1. **索引优化**：根据查询模式优化索引
2. **递归查询**：使用CTE优化递归查询
3. **缓存机制**：实现多级缓存策略
4. **懒加载**：大型菜单树支持懒加载

### 安全建议
1. **权限验证**：严格验证菜单访问权限
2. **XSS防护**：菜单标题和描述需要XSS过滤
3. **路由安全**：验证路由路径的安全性
4. **外链检查**：验证外部链接的安全性

## 扩展功能

### 菜单多语言支持
```sql
CREATE TABLE sys_menu_translations (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    menu_id BIGINT UNSIGNED NOT NULL,
    language_code VARCHAR(10) NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT NULL,
    
    UNIQUE KEY uk_menu_lang (menu_id, language_code),
    FOREIGN KEY (menu_id) REFERENCES sys_menus(id) ON DELETE CASCADE
);
```

### 菜单个性化配置
```sql
CREATE TABLE sys_user_menu_preferences (
    user_id BIGINT UNSIGNED NOT NULL,
    menu_id BIGINT UNSIGNED NOT NULL,
    is_favorite BOOLEAN DEFAULT FALSE,
    custom_title VARCHAR(100) NULL,
    custom_icon VARCHAR(50) NULL,
    custom_order INT NULL,
    
    PRIMARY KEY (user_id, menu_id),
    FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_id) REFERENCES sys_menus(id) ON DELETE CASCADE
);
```

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础菜单管理功能
- **v1.1** (计划): 添加菜单多语言和个性化配置功能
- **v1.2** (计划): 添加菜单分析和智能推荐功能
