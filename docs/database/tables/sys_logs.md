# sys_logs - 系统日志表

## 表说明

系统操作日志表，记录用户在系统中的所有重要操作，用于审计、安全监控和问题排查。支持结构化日志存储和高效查询。

## 表结构

```sql
CREATE TABLE sys_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '日志ID',
    
    -- 操作信息
    user_id BIGINT UNSIGNED NULL COMMENT '操作用户ID，NULL表示系统操作',
    action VARCHAR(100) NOT NULL COMMENT '操作动作，如create、update、delete、login',
    module VARCHAR(50) NOT NULL COMMENT '操作模块，如auth、cms、system',
    resource_type VARCHAR(50) NULL COMMENT '资源类型，如user、article、config',
    resource_id VARCHAR(100) NULL COMMENT '资源ID，可以是数字ID或字符串标识',
    resource_name VARCHAR(200) NULL COMMENT '资源名称，便于日志阅读',
    
    -- 操作详情
    operation_type ENUM('create', 'read', 'update', 'delete', 'login', 'logout', 'export', 'import', 'other') NOT NULL COMMENT '操作类型',
    description TEXT NULL COMMENT '操作描述，详细说明操作内容',
    
    -- 请求信息
    ip_address VARCHAR(45) NOT NULL COMMENT 'IP地址，支持IPv4和IPv6',
    user_agent TEXT NULL COMMENT '用户代理字符串',
    request_method VARCHAR(10) NULL COMMENT '请求方法，如GET、POST、PUT、DELETE',
    request_url VARCHAR(500) NULL COMMENT '请求URL',
    request_params JSON NULL COMMENT '请求参数，JSON格式',
    
    -- 响应信息
    response_status INT UNSIGNED NULL COMMENT 'HTTP响应状态码',
    response_time INT UNSIGNED NULL COMMENT '响应时间（毫秒）',
    response_size INT UNSIGNED NULL COMMENT '响应大小（字节）',
    
    -- 数据变更
    old_values JSON NULL COMMENT '变更前的数据，JSON格式',
    new_values JSON NULL COMMENT '变更后的数据，JSON格式',
    changed_fields JSON NULL COMMENT '变更的字段列表',
    
    -- 日志级别和状态
    level ENUM('debug', 'info', 'warning', 'error', 'critical') DEFAULT 'info' COMMENT '日志级别',
    status ENUM('success', 'failed', 'error', 'pending') DEFAULT 'success' COMMENT '操作状态',
    error_message TEXT NULL COMMENT '错误信息，操作失败时的详细错误',
    error_code VARCHAR(50) NULL COMMENT '错误代码',
    
    -- 会话信息
    session_id VARCHAR(100) NULL COMMENT '会话ID',
    trace_id VARCHAR(100) NULL COMMENT '追踪ID，用于分布式系统追踪',
    
    -- 地理位置信息
    country VARCHAR(50) NULL COMMENT '国家',
    region VARCHAR(50) NULL COMMENT '地区/省份',
    city VARCHAR(50) NULL COMMENT '城市',
    
    -- 设备信息
    device_type ENUM('desktop', 'mobile', 'tablet', 'other') NULL COMMENT '设备类型',
    browser VARCHAR(50) NULL COMMENT '浏览器名称',
    browser_version VARCHAR(20) NULL COMMENT '浏览器版本',
    os VARCHAR(50) NULL COMMENT '操作系统',
    os_version VARCHAR(20) NULL COMMENT '操作系统版本',
    
    -- 业务标签
    tags JSON NULL COMMENT '业务标签，JSON数组格式',
    category VARCHAR(50) NULL COMMENT '日志分类，如security、business、system',
    priority TINYINT UNSIGNED DEFAULT 1 COMMENT '优先级，1-5级，5为最高优先级',
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    
    -- 索引
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_module (module),
    INDEX idx_resource_type (resource_type),
    INDEX idx_resource_id (resource_id),
    INDEX idx_operation_type (operation_type),
    INDEX idx_ip_address (ip_address),
    INDEX idx_level (level),
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_priority (priority),
    INDEX idx_created_at (created_at),
    INDEX idx_session_id (session_id),
    INDEX idx_trace_id (trace_id),
    INDEX idx_user_created (user_id, created_at),
    INDEX idx_module_action (module, action),
    INDEX idx_resource_type_id (resource_type, resource_id),
    INDEX idx_level_created (level, created_at),
    INDEX idx_status_created (status, created_at),
    
    -- 外键约束
    FOREIGN KEY (user_id) REFERENCES auth_users(id) ON DELETE SET NULL
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统操作日志表'
PARTITION BY RANGE (YEAR(created_at)) (
    PARTITION p2024 VALUES LESS THAN (2025),
    PARTITION p2025 VALUES LESS THAN (2026),
    PARTITION p2026 VALUES LESS THAN (2027),
    PARTITION p_future VALUES LESS THAN MAXVALUE
);
```

## 字段详细说明

### 操作信息字段
- **user_id**: 操作用户ID，NULL表示系统自动操作
- **action**: 操作动作，采用动词形式，如'create_user'、'update_config'
- **module**: 操作模块，对应系统功能模块
- **resource_type**: 资源类型，操作的对象类型
- **resource_id**: 资源标识，可以是数字ID或字符串
- **resource_name**: 资源名称，便于日志阅读和理解

### 操作详情字段
- **operation_type**: 标准化的操作类型，便于统计分析
- **description**: 操作的详细描述，人类可读的操作说明

### 请求信息字段
- **ip_address**: 客户端IP地址，用于安全分析
- **user_agent**: 用户代理字符串，包含浏览器和设备信息
- **request_method**: HTTP请求方法
- **request_url**: 请求的URL路径
- **request_params**: 请求参数，JSON格式存储

### 响应信息字段
- **response_status**: HTTP响应状态码
- **response_time**: 请求处理时间，用于性能分析
- **response_size**: 响应数据大小

### 数据变更字段
- **old_values**: 变更前的数据快照
- **new_values**: 变更后的数据快照
- **changed_fields**: 具体变更的字段列表

### 日志级别字段
- **level**: 日志级别，用于日志过滤和告警
- **status**: 操作状态，标识操作是否成功
- **error_message**: 详细的错误信息
- **error_code**: 标准化的错误代码

### 会话和追踪字段
- **session_id**: 用户会话标识
- **trace_id**: 分布式追踪标识，用于跨服务追踪

### 地理位置字段
- **country/region/city**: 基于IP的地理位置信息

### 设备信息字段
- **device_type**: 设备类型分类
- **browser/browser_version**: 浏览器信息
- **os/os_version**: 操作系统信息

## 日志记录规范

### 操作动作命名规范
```
{module}.{resource}.{action}
```

### 示例日志动作
```sql
-- 用户管理操作
'auth.user.create'          -- 创建用户
'auth.user.update'          -- 更新用户
'auth.user.delete'          -- 删除用户
'auth.user.login'           -- 用户登录
'auth.user.logout'          -- 用户登出
'auth.role.assign'          -- 分配角色

-- 系统管理操作
'system.config.update'      -- 更新配置
'system.backup.create'      -- 创建备份
'system.maintenance.start'  -- 开始维护

-- 内容管理操作
'cms.article.create'        -- 创建文章
'cms.article.publish'       -- 发布文章
'cms.media.upload'          -- 上传媒体文件
```

## 常用查询

### 用户操作日志
```sql
SELECT 
    l.id,
    l.action,
    l.module,
    l.resource_type,
    l.resource_name,
    l.description,
    l.status,
    l.ip_address,
    l.created_at
FROM sys_logs l
WHERE l.user_id = ?
    AND l.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
ORDER BY l.created_at DESC
LIMIT 50;
```

### 安全审计日志
```sql
SELECT 
    l.user_id,
    u.username,
    l.action,
    l.ip_address,
    l.status,
    l.error_message,
    l.created_at
FROM sys_logs l
LEFT JOIN auth_users u ON l.user_id = u.id
WHERE l.level IN ('warning', 'error', 'critical')
    OR l.action LIKE '%login%'
    OR l.action LIKE '%permission%'
ORDER BY l.created_at DESC
LIMIT 100;
```

### 系统操作统计
```sql
SELECT 
    l.module,
    l.operation_type,
    COUNT(*) as operation_count,
    COUNT(CASE WHEN l.status = 'success' THEN 1 END) as success_count,
    COUNT(CASE WHEN l.status = 'failed' THEN 1 END) as failed_count,
    AVG(l.response_time) as avg_response_time
FROM sys_logs l
WHERE l.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY l.module, l.operation_type
ORDER BY operation_count DESC;
```

### 异常操作检测
```sql
-- 检测异常登录行为
SELECT 
    l.user_id,
    u.username,
    COUNT(DISTINCT l.ip_address) as ip_count,
    COUNT(*) as login_count,
    MIN(l.created_at) as first_login,
    MAX(l.created_at) as last_login
FROM sys_logs l
INNER JOIN auth_users u ON l.user_id = u.id
WHERE l.action = 'auth.user.login'
    AND l.created_at >= DATE_SUB(NOW(), INTERVAL 1 DAY)
GROUP BY l.user_id
HAVING ip_count > 5 OR login_count > 50
ORDER BY ip_count DESC, login_count DESC;
```

### 性能分析查询
```sql
-- 慢操作分析
SELECT 
    l.module,
    l.action,
    COUNT(*) as operation_count,
    AVG(l.response_time) as avg_time,
    MAX(l.response_time) as max_time,
    MIN(l.response_time) as min_time
FROM sys_logs l
WHERE l.response_time IS NOT NULL
    AND l.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY l.module, l.action
HAVING avg_time > 1000  -- 平均响应时间超过1秒
ORDER BY avg_time DESC;
```

## 日志写入优化

### 批量插入存储过程
```sql
DELIMITER $$
CREATE PROCEDURE BatchInsertLogs(
    IN log_data JSON
)
BEGIN
    DECLARE i INT DEFAULT 0;
    DECLARE log_count INT;
    
    SET log_count = JSON_LENGTH(log_data);
    
    START TRANSACTION;
    
    WHILE i < log_count DO
        INSERT INTO sys_logs (
            user_id, action, module, resource_type, resource_id,
            operation_type, description, ip_address, user_agent,
            request_method, request_url, response_status, level, status
        ) VALUES (
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].user_id'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].action'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].module'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].resource_type'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].resource_id'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].operation_type'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].description'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].ip_address'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].user_agent'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].request_method'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].request_url'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].response_status'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].level'))),
            JSON_UNQUOTE(JSON_EXTRACT(log_data, CONCAT('$[', i, '].status')))
        );
        
        SET i = i + 1;
    END WHILE;
    
    COMMIT;
END$$
DELIMITER ;
```

## 日志清理策略

### 自动清理事件
```sql
DELIMITER $$
CREATE EVENT auto_cleanup_logs
ON SCHEDULE EVERY 1 DAY
STARTS TIMESTAMP(CURRENT_DATE, '02:00:00')
DO
BEGIN
    -- 删除90天前的普通日志
    DELETE FROM sys_logs 
    WHERE level = 'info' 
        AND created_at < DATE_SUB(NOW(), INTERVAL 90 DAY);
    
    -- 删除180天前的警告日志
    DELETE FROM sys_logs 
    WHERE level = 'warning' 
        AND created_at < DATE_SUB(NOW(), INTERVAL 180 DAY);
    
    -- 删除365天前的错误日志
    DELETE FROM sys_logs 
    WHERE level IN ('error', 'critical') 
        AND created_at < DATE_SUB(NOW(), INTERVAL 365 DAY);
        
    -- 优化表
    OPTIMIZE TABLE sys_logs;
END$$
DELIMITER ;
```

## 维护建议

### 性能优化
1. **分区策略**：按时间分区，提高查询性能
2. **索引优化**：根据查询模式优化索引结构
3. **异步写入**：使用消息队列异步写入日志
4. **批量操作**：批量插入和删除日志记录

### 存储优化
1. **数据压缩**：对历史日志进行压缩存储
2. **冷热分离**：将历史日志迁移到冷存储
3. **定期清理**：根据业务需求定期清理过期日志
4. **归档策略**：重要日志归档到长期存储

### 安全建议
1. **敏感信息过滤**：避免记录密码等敏感信息
2. **访问控制**：严格控制日志查看权限
3. **数据脱敏**：对敏感数据进行脱敏处理
4. **完整性保护**：防止日志被恶意篡改

## 扩展功能

### 日志告警规则表
```sql
CREATE TABLE sys_log_alert_rules (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    rule_name VARCHAR(100) NOT NULL,
    conditions JSON NOT NULL,
    alert_level ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    notification_channels JSON NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 日志统计视图
```sql
CREATE VIEW sys_log_stats AS
SELECT 
    DATE(created_at) as log_date,
    module,
    operation_type,
    level,
    status,
    COUNT(*) as log_count,
    COUNT(DISTINCT user_id) as user_count,
    AVG(response_time) as avg_response_time
FROM sys_logs
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY DATE(created_at), module, operation_type, level, status;
```

## 版本历史

- **v1.0** (2024-10-04): 初始版本，包含基础日志记录功能
- **v1.1** (计划): 添加日志告警和实时监控功能
- **v1.2** (计划): 添加日志分析和可视化功能
