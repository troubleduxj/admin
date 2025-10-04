# sys_notifications - 系统通知表

## 表说明

系统通知表，存储系统内的各种通知消息，支持多种通知类型、批量发送、定时发送和状态跟踪。

## 表结构

```sql
CREATE TABLE sys_notifications (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '通知ID',
    
    -- 基本信息
    title VARCHAR(200) NOT NULL COMMENT '通知标题',
    content TEXT NOT NULL COMMENT '通知内容，支持HTML格式',
    summary VARCHAR(500) NULL COMMENT '通知摘要，用于列表显示',
    
    -- 通知分类
    type ENUM('system', 'security', 'business', 'reminder', 'announcement', 'warning', 'error') DEFAULT 'system' COMMENT '通知类型',
    category VARCHAR(50) NULL COMMENT '通知分类，如maintenance、update、promotion',
    priority ENUM('low', 'normal', 'high', 'urgent') DEFAULT 'normal' COMMENT '优先级',
    level ENUM('info', 'success', 'warning', 'error') DEFAULT 'info' COMMENT '通知级别，用于界面显示',
    
    -- 发送者信息
    sender_id BIGINT UNSIGNED NULL COMMENT '发送者用户ID，NULL表示系统发送',
    sender_name VARCHAR(100) NULL COMMENT '发送者名称，用于显示',
    sender_type ENUM('user', 'system', 'auto') DEFAULT 'system' COMMENT '发送者类型',
    
    -- 接收者信息
    receiver_type ENUM('user', 'role', 'all', 'custom') NOT NULL COMMENT '接收者类型：user-指定用户，role-角色用户，all-所有用户，custom-自定义',
    receiver_ids JSON NULL COMMENT '接收者ID列表，JSON数组格式',
    receiver_count INT UNSIGNED DEFAULT 0 COMMENT '接收者总数',
    
    -- 发送控制
    send_method ENUM('web', 'email', 'sms', 'push', 'multiple') DEFAULT 'web' COMMENT '发送方式',
    send_channels JSON NULL COMMENT '发送渠道配置，JSON格式',
    
    -- 时间控制
    send_at TIMESTAMP NULL COMMENT '发送时间，NULL表示立即发送',
    expires_at TIMESTAMP NULL COMMENT '过期时间，过期后不再显示',
    
    -- 状态信息
    status ENUM('draft', 'pending', 'sending', 'sent', 'failed', 'cancelled') DEFAULT 'draft' COMMENT '通知状态',
    is_published BOOLEAN DEFAULT FALSE COMMENT '是否已发布',
    is_read_required BOOLEAN DEFAULT FALSE COMMENT '是否需要确认已读',
    
    -- 显示控制
    is_popup BOOLEAN DEFAULT FALSE COMMENT '是否弹窗显示',
    is_sticky BOOLEAN DEFAULT FALSE COMMENT '是否置顶显示',
    is_closable BOOLEAN DEFAULT TRUE COMMENT '是否可关闭',
    
    -- 统计信息
    sent_count INT UNSIGNED DEFAULT 0 COMMENT '已发送数量',
    read_count INT UNSIGNED DEFAULT 0 COMMENT '已读数量',
    click_count INT UNSIGNED DEFAULT 0 COMMENT '点击数量',
    
    -- 附加信息
    icon VARCHAR(50) NULL COMMENT '通知图标',
    color VARCHAR(7) NULL COMMENT '通知颜色，十六进制颜色值',
    image_url VARCHAR(500) NULL COMMENT '通知图片URL',
    action_url VARCHAR(500) NULL COMMENT '操作链接URL',
    action_text VARCHAR(50) NULL COMMENT '操作按钮文本',
    
    -- 元数据
    meta JSON NULL COMMENT '元数据，JSON格式，存储额外信息',
    tags JSON NULL COMMENT '标签，JSON数组格式，用于分类和搜索',
    
    -- 模板信息
    template_id BIGINT UNSIGNED NULL COMMENT '通知模板ID',
    template_vars JSON NULL COMMENT '模板变量，JSON格式',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    sent_at TIMESTAMP NULL COMMENT '实际发送时间',
    deleted_at TIMESTAMP NULL DEFAULT NULL COMMENT '删除时间，软删除',
    
    -- 索引
    INDEX idx_type (type),
    INDEX idx_category (category),
    INDEX idx_priority (priority),
    INDEX idx_level (level),
    INDEX idx_sender_id (sender_id),
    INDEX idx_receiver_type (receiver_type),
    INDEX idx_send_method (send_method),
    INDEX idx_status (status),
    INDEX idx_is_published (is_published),
    INDEX idx_send_at (send_at),
    INDEX idx_expires_at (expires_at),
    INDEX idx_created_at (created_at),
    INDEX idx_sent_at (sent_at),
    INDEX idx_deleted_at (deleted_at),
    INDEX idx_template_id (template_id),
    INDEX idx_status_send_at (status, send_at),
    INDEX idx_type_priority (type, priority),
    INDEX idx_receiver_type_status (receiver_type, status),
    
    -- 外键约束
    FOREIGN KEY (sender_id) REFERENCES auth_users(id) ON DELETE SET NULL,
    FOREIGN KEY (template_id) REFERENCES sys_notification_templates(id) ON DELETE SET NULL
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统通知表';
```

## 字段详细说明

### 基本信息字段
- **title**: 通知标题，简洁明了的通知主题
- **content**: 通知详细内容，支持HTML格式
- **summary**: 通知摘要，用于列表显示和预览

### 通知分类字段
- **type**: 通知类型，用于业务分类
- **category**: 通知分类，更细粒度的分类
- **priority**: 优先级，影响通知的显示顺序和处理优先级
- **level**: 通知级别，用于界面样式和图标显示

### 发送者信息字段
- **sender_id**: 发送者用户ID，NULL表示系统发送
- **sender_name**: 发送者显示名称
- **sender_type**: 发送者类型，区分用户发送和系统发送

### 接收者信息字段
- **receiver_type**: 接收者类型，支持多种接收者模式
- **receiver_ids**: 接收者ID列表，JSON数组格式
- **receiver_count**: 接收者总数，冗余字段，提高查询性能

### 发送控制字段
- **send_method**: 发送方式，支持多种通知渠道
- **send_channels**: 发送渠道详细配置

### 时间控制字段
- **send_at**: 计划发送时间，支持定时发送
- **expires_at**: 通知过期时间，过期后自动隐藏

### 状态信息字段
- **status**: 通知发送状态，跟踪通知生命周期
- **is_published**: 发布状态，控制通知是否可见
- **is_read_required**: 是否需要确认已读

### 显示控制字段
- **is_popup**: 是否弹窗显示，重要通知可设置弹窗
- **is_sticky**: 是否置顶显示，重要通知置顶
- **is_closable**: 是否可关闭，某些重要通知不可关闭

### 统计信息字段
- **sent_count**: 已发送数量统计
- **read_count**: 已读数量统计
- **click_count**: 点击数量统计

### 附加信息字段
- **icon**: 通知图标，用于界面显示
- **color**: 通知颜色，用于主题色彩
- **image_url**: 通知图片，丰富通知内容
- **action_url**: 操作链接，支持通知交互
- **action_text**: 操作按钮文本

### 模板信息字段
- **template_id**: 通知模板ID，支持模板化通知
- **template_vars**: 模板变量，用于模板渲染

## 通知类型规范

### 系统通知类型
```sql
-- 系统维护通知
'system.maintenance'        -- 系统维护
'system.update'            -- 系统更新
'system.backup'            -- 系统备份

-- 安全通知
'security.login'           -- 登录提醒
'security.password'        -- 密码变更
'security.permission'      -- 权限变更

-- 业务通知
'business.order'           -- 订单通知
'business.payment'         -- 支付通知
'business.approval'        -- 审批通知

-- 提醒通知
'reminder.task'            -- 任务提醒
'reminder.deadline'        -- 截止日期提醒
'reminder.meeting'         -- 会议提醒
```

## 预置通知数据

```sql
INSERT INTO sys_notifications (title, content, summary, type, category, priority, level, sender_type, receiver_type, send_method, status, is_published) VALUES

-- 系统公告
('系统维护通知', '系统将于今晚22:00-24:00进行维护升级，期间可能无法正常访问，请提前保存工作内容。', '系统维护通知：今晚22:00-24:00', 'system', 'maintenance', 'high', 'warning', 'system', 'all', 'web', 'sent', TRUE),

-- 安全提醒
('密码安全提醒', '为了您的账户安全，建议定期更换密码，密码应包含大小写字母、数字和特殊字符。', '定期更换密码，保障账户安全', 'security', 'password', 'normal', 'info', 'system', 'all', 'web', 'sent', TRUE),

-- 功能更新
('新功能上线通知', '系统新增了数据导出功能，您可以在用户管理页面导出用户数据，支持Excel和CSV格式。', '新增数据导出功能', 'announcement', 'feature', 'normal', 'success', 'system', 'all', 'web', 'sent', TRUE),

-- 欢迎消息
('欢迎使用系统', '欢迎使用Shadcn Admin管理系统！如有任何问题，请联系系统管理员。', '欢迎使用系统', 'system', 'welcome', 'normal', 'info', 'system', 'user', 'web', 'draft', FALSE);
```

## 关联表设计

### 用户通知状态表
```sql
CREATE TABLE sys_user_notifications (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '记录ID',
    user_id BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
    notification_id BIGINT UNSIGNED NOT NULL COMMENT '通知ID',
    
    -- 状态信息
    is_read BOOLEAN DEFAULT FALSE COMMENT '是否已读',
    is_clicked BOOLEAN DEFAULT FALSE COMMENT '是否已点击',
    is_deleted BOOLEAN DEFAULT FALSE COMMENT '是否已删除',
    
    -- 时间信息
    sent_at TIMESTAMP NULL COMMENT '发送时间',
    read_at TIMESTAMP NULL COMMENT '阅读时间',
    clicked_at TIMESTAMP NULL COMMENT '点击时间',
    deleted_at TIMESTAMP NULL COMMENT '删除时间',
    
    -- 发送信息
    send_method VARCHAR(20) NULL COMMENT '发送方式',
    send_status ENUM('pending', 'sent', 'failed') DEFAULT 'pending' COMMENT '发送状态',
    error_message TEXT NULL COMMENT '发送失败原因',
    
    -- 索引
    INDEX idx_user_id (user_id),
    INDEX idx_notification_id (notification_id),
    INDEX idx_is_read (is_read),
    INDEX idx_sent_at (sent_at),
    INDEX idx_read_at (read_at),
    INDEX idx_user_read (user_id, is_read),
    INDEX idx_user_sent (user_id, sent_at),
    
    -- 外键约束
    FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE CASCADE,
    FOREIGN KEY (notification_id) REFERENCES sys_notifications(id) ON DELETE CASCADE,
    
    -- 唯一约束
    UNIQUE KEY uk_user_notification (user_id, notification_id)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户通知状态表';
```

### 通知模板表
```sql
CREATE TABLE sys_notification_templates (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '模板ID',
    name VARCHAR(100) NOT NULL UNIQUE COMMENT '模板名称',
    title VARCHAR(200) NOT NULL COMMENT '模板标题',
    content TEXT NOT NULL COMMENT '模板内容，支持变量占位符',
    
    -- 模板分类
    type VARCHAR(50) NOT NULL COMMENT '模板类型',
    category VARCHAR(50) NULL COMMENT '模板分类',
    
    -- 模板配置
    variables JSON NULL COMMENT '模板变量定义，JSON格式',
    default_values JSON NULL COMMENT '默认值，JSON格式',
    
    -- 状态控制
    is_active BOOLEAN DEFAULT TRUE COMMENT '是否启用',
    is_system BOOLEAN DEFAULT FALSE COMMENT '是否系统模板',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    -- 索引
    INDEX idx_name (name),
    INDEX idx_type (type),
    INDEX idx_category (category),
    INDEX idx_is_active (is_active)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='通知模板表';
```

## 常用查询

### 获取用户未读通知
```sql
SELECT 
    n.id,
    n.title,
    n.summary,
    n.type,
    n.priority,
    n.level,
    n.icon,
    n.color,
    n.action_url,
    n.action_text,
    n.created_at,
    un.sent_at
FROM sys_notifications n
INNER JOIN sys_user_notifications un ON n.id = un.notification_id
WHERE un.user_id = ?
    AND un.is_read = FALSE
    AND un.is_deleted = FALSE
    AND n.is_published = TRUE
    AND (n.expires_at IS NULL OR n.expires_at > NOW())
ORDER BY n.priority DESC, n.created_at DESC
LIMIT 20;
```

### 获取系统公告
```sql
SELECT 
    id, title, content, summary, type, priority, level,
    icon, color, image_url, action_url, action_text,
    created_at, expires_at
FROM sys_notifications 
WHERE type IN ('announcement', 'system')
    AND is_published = TRUE
    AND status = 'sent'
    AND (expires_at IS NULL OR expires_at > NOW())
    AND deleted_at IS NULL
ORDER BY is_sticky DESC, priority DESC, created_at DESC;
```

### 通知发送统计
```sql
SELECT 
    n.id,
    n.title,
    n.type,
    n.receiver_count,
    n.sent_count,
    n.read_count,
    n.click_count,
    ROUND(n.read_count / n.sent_count * 100, 2) as read_rate,
    ROUND(n.click_count / n.sent_count * 100, 2) as click_rate,
    n.created_at,
    n.sent_at
FROM sys_notifications n
WHERE n.status = 'sent'
    AND n.sent_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
ORDER BY n.sent_at DESC;
```

### 用户通知偏好统计
```sql
SELECT 
    u.id,
    u.username,
    COUNT(un.id) as total_notifications,
    COUNT(CASE WHEN un.is_read = TRUE THEN 1 END) as read_notifications,
    COUNT(CASE WHEN un.is_clicked = TRUE THEN 1 END) as clicked_notifications,
    AVG(TIMESTAMPDIFF(MINUTE, un.sent_at, un.read_at)) as avg_read_time_minutes
FROM auth_users u
LEFT JOIN sys_user_notifications un ON u.id = un.user_id
    AND un.sent_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY u.id
HAVING total_notifications > 0
ORDER BY read_notifications DESC;
```

## 通知发送机制

### 批量发送存储过程
```sql
DELIMITER $$
CREATE PROCEDURE SendNotificationToUsers(
    IN p_notification_id BIGINT UNSIGNED,
    IN p_user_ids JSON
)
BEGIN
    DECLARE i INT DEFAULT 0;
    DECLARE user_count INT;
    DECLARE current_user_id BIGINT UNSIGNED;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
    END;
    
    START TRANSACTION;
    
    SET user_count = JSON_LENGTH(p_user_ids);
    
    WHILE i < user_count DO
        SET current_user_id = JSON_UNQUOTE(JSON_EXTRACT(p_user_ids, CONCAT('$[', i, ']')));
        
        INSERT INTO sys_user_notifications (
            user_id, notification_id, sent_at, send_status
        ) VALUES (
            current_user_id, p_notification_id, NOW(), 'sent'
        ) ON DUPLICATE KEY UPDATE
            sent_at = NOW(),
            send_status = 'sent';
        
        SET i = i + 1;
    END WHILE;
    
    -- 更新通知发送统计
    UPDATE sys_notifications 
    SET sent_count = (
        SELECT COUNT(*) FROM sys_user_notifications 
        WHERE notification_id = p_notification_id
    ),
    status = 'sent',
    sent_at = NOW()
    WHERE id = p_notification_id;
    
    COMMIT;
END$$
DELIMITER ;
```

### 定时发送事件
```sql
DELIMITER $$
CREATE EVENT auto_send_scheduled_notifications
ON SCHEDULE EVERY 1 MINUTE
DO
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE notification_id BIGINT UNSIGNED;
    DECLARE receiver_ids JSON;
    
    DECLARE notification_cursor CURSOR FOR
        SELECT id, receiver_ids
        FROM sys_notifications 
        WHERE status = 'pending'
            AND send_at <= NOW()
            AND deleted_at IS NULL;
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
    
    OPEN notification_cursor;
    
    notification_loop: LOOP
        FETCH notification_cursor INTO notification_id, receiver_ids;
        
        IF done THEN
            LEAVE notification_loop;
        END IF;
        
        -- 调用发送存储过程
        CALL SendNotificationToUsers(notification_id, receiver_ids);
        
    END LOOP;
    
    CLOSE notification_cursor;
END$$
DELIMITER ;
```

## 维护建议

### 数据清理
1. **过期通知**：定期清理过期的通知记录
2. **已读通知**：清理长期已读的通知状态记录
3. **失败记录**：清理发送失败的通知记录
4. **统计优化**：定期更新统计字段

### 性能优化
1. **分区策略**：按时间分区，提高查询性能
2. **索引优化**：根据查询模式优化索引
3. **缓存策略**：缓存热点通知数据
4. **异步处理**：使用消息队列异步发送通知

### 安全建议
1. **内容过滤**：过滤通知内容中的恶意代码
2. **权限控制**：严格控制通知发送权限
3. **频率限制**：防止通知轰炸攻击
4. **敏感信息**：避免在通知中包含敏感信息

## 扩展功能

### 通知订阅管理
```sql
CREATE TABLE sys_notification_subscriptions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    is_subscribed BOOLEAN DEFAULT TRUE,
    send_methods JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE KEY uk_user_type (user_id, notification_type),
    FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE CASCADE
);
```

### 通知统计视图
```sql
CREATE VIEW sys_notification_stats AS
SELECT 
    DATE(created_at) as notification_date,
    type,
    priority,
    COUNT(*) as total_count,
    SUM(sent_count) as total_sent,
    SUM(read_count) as total_read,
    SUM(click_count) as total_clicked,
    AVG(read_count / NULLIF(sent_count, 0)) as avg_read_rate
FROM sys_notifications
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
    AND deleted_at IS NULL
GROUP BY DATE(created_at), type, priority;
```

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础通知管理功能
- **v1.1** (计划): 添加通知模板和批量操作功能
- **v1.2** (计划): 添加通知订阅和个性化推送功能
