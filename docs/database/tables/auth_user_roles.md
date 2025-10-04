# auth_user_roles - 用户角色关联表

## 表说明

用户角色关联表，存储用户与角色的多对多关系。支持角色的动态分配、有效期控制和分配审计。

## 表结构

```sql
CREATE TABLE auth_user_roles (
    user_id BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
    role_id BIGINT UNSIGNED NOT NULL COMMENT '角色ID',
    
    -- 分配信息
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '分配时间',
    assigned_by BIGINT UNSIGNED NULL COMMENT '分配者用户ID',
    assigned_reason VARCHAR(500) NULL COMMENT '分配原因或备注',
    
    -- 有效期控制
    effective_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '生效时间',
    expires_at TIMESTAMP NULL COMMENT '过期时间，NULL表示永久有效',
    
    -- 状态控制
    status ENUM('active', 'inactive', 'expired', 'revoked') DEFAULT 'active' COMMENT '状态：active-活跃，inactive-非活跃，expired-已过期，revoked-已撤销',
    is_primary BOOLEAN DEFAULT FALSE COMMENT '是否主要角色，用于确定用户的主要身份',
    
    -- 撤销信息
    revoked_at TIMESTAMP NULL COMMENT '撤销时间',
    revoked_by BIGINT UNSIGNED NULL COMMENT '撤销者用户ID',
    revoked_reason VARCHAR(500) NULL COMMENT '撤销原因',
    
    -- 审批信息
    approval_status ENUM('pending', 'approved', 'rejected') DEFAULT 'approved' COMMENT '审批状态',
    approved_at TIMESTAMP NULL COMMENT '审批时间',
    approved_by BIGINT UNSIGNED NULL COMMENT '审批者用户ID',
    approval_notes TEXT NULL COMMENT '审批备注',
    
    -- 主键和索引
    PRIMARY KEY (user_id, role_id),
    
    INDEX idx_user_id (user_id),
    INDEX idx_role_id (role_id),
    INDEX idx_assigned_at (assigned_at),
    INDEX idx_assigned_by (assigned_by),
    INDEX idx_expires_at (expires_at),
    INDEX idx_status (status),
    INDEX idx_is_primary (is_primary),
    INDEX idx_approval_status (approval_status),
    INDEX idx_user_status (user_id, status),
    INDEX idx_role_status (role_id, status),
    INDEX idx_effective_expires (effective_at, expires_at),
    
    -- 外键约束
    FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES auth_roles(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES auth_users(id) ON DELETE SET NULL,
    FOREIGN KEY (revoked_by) REFERENCES auth_users(id) ON DELETE SET NULL,
    FOREIGN KEY (approved_by) REFERENCES auth_users(id) ON DELETE SET NULL
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户角色关联表';
```

## 字段详细说明

### 主键字段
- **user_id**: 用户ID，外键关联auth_users表
- **role_id**: 角色ID，外键关联auth_roles表

### 分配信息字段
- **assigned_at**: 角色分配时间，记录何时分配的角色
- **assigned_by**: 分配者ID，记录是谁分配的角色
- **assigned_reason**: 分配原因，记录为什么分配这个角色

### 有效期控制字段
- **effective_at**: 角色生效时间，支持延迟生效
- **expires_at**: 角色过期时间，NULL表示永久有效

### 状态控制字段
- **status**: 角色状态，控制角色是否有效
- **is_primary**: 是否主要角色，用户可能有多个角色，标识主要身份

### 撤销信息字段
- **revoked_at**: 角色撤销时间
- **revoked_by**: 撤销者ID，记录是谁撤销的角色
- **revoked_reason**: 撤销原因，记录为什么撤销角色

### 审批信息字段
- **approval_status**: 审批状态，支持角色分配审批流程
- **approved_at**: 审批通过时间
- **approved_by**: 审批者ID
- **approval_notes**: 审批备注信息

## 索引说明

### 主键索引
- **PRIMARY KEY (user_id, role_id)**: 复合主键，确保用户角色关系唯一

### 外键索引
- **idx_user_id**: 用户ID索引，用于查询用户的所有角色
- **idx_role_id**: 角色ID索引，用于查询角色的所有用户

### 查询索引
- **idx_status**: 状态索引，筛选有效的角色关系
- **idx_is_primary**: 主要角色索引，快速查找用户主要角色
- **idx_expires_at**: 过期时间索引，用于清理过期角色

### 复合索引
- **idx_user_status**: 用户+状态复合索引，常用查询组合
- **idx_role_status**: 角色+状态复合索引，统计角色使用情况
- **idx_effective_expires**: 生效时间+过期时间复合索引，时间范围查询

## 业务规则

### 角色分配规则
1. **唯一性检查**：同一用户不能重复分配相同角色
2. **角色状态检查**：只能分配启用状态的角色
3. **用户状态检查**：只能为活跃用户分配角色
4. **权限验证**：分配角色需要相应的管理权限

### 有效期规则
1. **时间验证**：生效时间不能晚于过期时间
2. **自动过期**：系统定时检查并更新过期角色状态
3. **延迟生效**：支持设置未来时间生效的角色

### 主要角色规则
1. **唯一主要角色**：每个用户只能有一个主要角色
2. **自动设置**：用户第一个角色自动设为主要角色
3. **变更限制**：主要角色变更需要特殊权限

### 审批规则
1. **高风险角色**：某些角色分配需要审批
2. **审批流程**：pending → approved/rejected
3. **自动审批**：低风险角色可以自动审批

## 常用查询

### 获取用户有效角色
```sql
SELECT 
    ur.user_id,
    ur.role_id,
    r.name as role_name,
    r.display_name,
    ur.is_primary,
    ur.assigned_at,
    ur.expires_at
FROM auth_user_roles ur
INNER JOIN auth_roles r ON ur.role_id = r.id
WHERE ur.user_id = ?
    AND ur.status = 'active'
    AND ur.approval_status = 'approved'
    AND (ur.effective_at IS NULL OR ur.effective_at <= NOW())
    AND (ur.expires_at IS NULL OR ur.expires_at > NOW())
    AND r.is_active = TRUE
    AND r.deleted_at IS NULL
ORDER BY ur.is_primary DESC, ur.assigned_at ASC;
```

### 获取角色用户统计
```sql
SELECT 
    r.id,
    r.name,
    r.display_name,
    COUNT(ur.user_id) as total_users,
    COUNT(CASE WHEN ur.status = 'active' THEN 1 END) as active_users,
    COUNT(CASE WHEN ur.expires_at IS NOT NULL AND ur.expires_at <= NOW() THEN 1 END) as expired_users
FROM auth_roles r
LEFT JOIN auth_user_roles ur ON r.id = ur.role_id
WHERE r.deleted_at IS NULL
GROUP BY r.id
ORDER BY active_users DESC;
```

### 获取待审批的角色分配
```sql
SELECT 
    ur.user_id,
    ur.role_id,
    u.username,
    u.email,
    r.display_name as role_name,
    ur.assigned_at,
    ur.assigned_reason,
    assigner.username as assigned_by_username
FROM auth_user_roles ur
INNER JOIN auth_users u ON ur.user_id = u.id
INNER JOIN auth_roles r ON ur.role_id = r.id
LEFT JOIN auth_users assigner ON ur.assigned_by = assigner.id
WHERE ur.approval_status = 'pending'
ORDER BY ur.assigned_at ASC;
```

### 查找即将过期的角色
```sql
SELECT 
    ur.user_id,
    ur.role_id,
    u.username,
    u.email,
    r.display_name as role_name,
    ur.expires_at,
    DATEDIFF(ur.expires_at, NOW()) as days_until_expiry
FROM auth_user_roles ur
INNER JOIN auth_users u ON ur.user_id = u.id
INNER JOIN auth_roles r ON ur.role_id = r.id
WHERE ur.status = 'active'
    AND ur.expires_at IS NOT NULL
    AND ur.expires_at BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 30 DAY)
ORDER BY ur.expires_at ASC;
```

## 触发器示例

### 主要角色唯一性触发器
```sql
DELIMITER $$
CREATE TRIGGER ensure_single_primary_role
BEFORE INSERT ON auth_user_roles
FOR EACH ROW
BEGIN
    -- 如果设置为主要角色，先清除该用户的其他主要角色
    IF NEW.is_primary = TRUE THEN
        UPDATE auth_user_roles 
        SET is_primary = FALSE 
        WHERE user_id = NEW.user_id AND is_primary = TRUE;
    END IF;
    
    -- 如果是用户的第一个角色，自动设为主要角色
    IF (SELECT COUNT(*) FROM auth_user_roles WHERE user_id = NEW.user_id) = 0 THEN
        SET NEW.is_primary = TRUE;
    END IF;
END$$

CREATE TRIGGER ensure_single_primary_role_update
BEFORE UPDATE ON auth_user_roles
FOR EACH ROW
BEGIN
    -- 如果设置为主要角色，先清除该用户的其他主要角色
    IF NEW.is_primary = TRUE AND OLD.is_primary = FALSE THEN
        UPDATE auth_user_roles 
        SET is_primary = FALSE 
        WHERE user_id = NEW.user_id AND is_primary = TRUE AND (user_id != OLD.user_id OR role_id != OLD.role_id);
    END IF;
END$$
DELIMITER ;
```

### 自动过期处理触发器
```sql
DELIMITER $$
CREATE EVENT auto_expire_user_roles
ON SCHEDULE EVERY 1 HOUR
DO
BEGIN
    -- 自动将过期的角色状态设为expired
    UPDATE auth_user_roles 
    SET status = 'expired' 
    WHERE status = 'active' 
        AND expires_at IS NOT NULL 
        AND expires_at <= NOW();
END$$
DELIMITER ;
```

## 存储过程示例

### 分配角色存储过程
```sql
DELIMITER $$
CREATE PROCEDURE AssignUserRole(
    IN p_user_id BIGINT UNSIGNED,
    IN p_role_id BIGINT UNSIGNED,
    IN p_assigned_by BIGINT UNSIGNED,
    IN p_assigned_reason VARCHAR(500),
    IN p_expires_at TIMESTAMP,
    OUT p_result VARCHAR(100)
)
BEGIN
    DECLARE v_role_exists INT DEFAULT 0;
    DECLARE v_user_exists INT DEFAULT 0;
    DECLARE v_already_assigned INT DEFAULT 0;
    DECLARE v_requires_approval BOOLEAN DEFAULT FALSE;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SET p_result = 'ERROR: 分配角色失败';
    END;
    
    START TRANSACTION;
    
    -- 检查用户是否存在且状态正常
    SELECT COUNT(*) INTO v_user_exists 
    FROM auth_users 
    WHERE id = p_user_id AND status = 'active' AND deleted_at IS NULL;
    
    IF v_user_exists = 0 THEN
        SET p_result = 'ERROR: 用户不存在或状态异常';
        ROLLBACK;
    ELSE
        -- 检查角色是否存在且状态正常
        SELECT COUNT(*) INTO v_role_exists 
        FROM auth_roles 
        WHERE id = p_role_id AND is_active = TRUE AND deleted_at IS NULL;
        
        IF v_role_exists = 0 THEN
            SET p_result = 'ERROR: 角色不存在或已禁用';
            ROLLBACK;
        ELSE
            -- 检查是否已经分配过该角色
            SELECT COUNT(*) INTO v_already_assigned 
            FROM auth_user_roles 
            WHERE user_id = p_user_id AND role_id = p_role_id AND status IN ('active', 'pending');
            
            IF v_already_assigned > 0 THEN
                SET p_result = 'ERROR: 用户已拥有该角色';
                ROLLBACK;
            ELSE
                -- 检查角色是否需要审批
                SELECT requires_approval INTO v_requires_approval 
                FROM auth_roles 
                WHERE id = p_role_id;
                
                -- 插入角色分配记录
                INSERT INTO auth_user_roles (
                    user_id, role_id, assigned_by, assigned_reason, expires_at,
                    approval_status
                ) VALUES (
                    p_user_id, p_role_id, p_assigned_by, p_assigned_reason, p_expires_at,
                    CASE WHEN v_requires_approval THEN 'pending' ELSE 'approved' END
                );
                
                IF v_requires_approval THEN
                    SET p_result = 'SUCCESS: 角色分配成功，等待审批';
                ELSE
                    SET p_result = 'SUCCESS: 角色分配成功';
                END IF;
                
                COMMIT;
            END IF;
        END IF;
    END IF;
END$$
DELIMITER ;
```

## 维护建议

### 定期清理
1. **过期角色**：定期清理长期过期的角色关系
2. **撤销记录**：清理过期的撤销记录
3. **审批记录**：清理过期的审批记录

### 性能优化
1. **分区策略**：按时间分区，提高查询性能
2. **索引优化**：根据查询模式优化索引
3. **缓存策略**：缓存用户角色信息

### 数据一致性
1. **定期同步**：同步角色统计字段
2. **数据校验**：定期校验数据完整性
3. **冗余清理**：清理无效的关联关系

## 扩展功能

### 角色继承
```sql
-- 可以扩展角色继承功能
ALTER TABLE auth_user_roles ADD COLUMN inherited_from BIGINT UNSIGNED NULL COMMENT '继承来源角色ID';
```

### 角色权重
```sql
-- 可以扩展角色权重功能
ALTER TABLE auth_user_roles ADD COLUMN weight INT DEFAULT 0 COMMENT '角色权重，用于权限冲突时的优先级判断';
```

### 分配来源
```sql
-- 可以扩展分配来源功能
ALTER TABLE auth_user_roles ADD COLUMN source ENUM('manual', 'auto', 'import', 'sync') DEFAULT 'manual' COMMENT '分配来源';
```

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础用户角色关联功能
- **v1.1** (计划): 添加角色继承和批量操作功能
- **v1.2** (计划): 添加角色权重和冲突解决功能
