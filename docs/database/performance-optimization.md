# 数据库性能优化指南

## 📋 概述

本文档提供了数据库性能优化的最佳实践和具体方法，帮助开发团队构建高性能的数据库应用。

## 🎯 优化目标

### 性能指标
- **响应时间**：查询执行时间 < 100ms（简单查询）< 1s（复杂查询）
- **吞吐量**：每秒处理的查询数量（QPS）
- **并发性**：同时处理的连接数
- **资源利用率**：CPU、内存、磁盘IO使用率

### 优化层次
1. **硬件层面**：服务器配置、存储设备
2. **系统层面**：操作系统、MySQL配置
3. **数据库层面**：表结构、索引设计
4. **应用层面**：SQL优化、连接池管理

## 🔍 索引优化

### 1. 索引设计原则

#### 基本原则
```sql
-- ✅ 正确的索引设计
-- 1. 为WHERE条件创建索引
CREATE INDEX idx_users_status ON users(status);

-- 2. 为ORDER BY创建索引
CREATE INDEX idx_users_created_desc ON users(created_at DESC);

-- 3. 复合索引遵循最左前缀原则
CREATE INDEX idx_users_status_created ON users(status, created_at);

-- 4. 覆盖索引减少回表查询
CREATE INDEX idx_users_status_name_email ON users(status, name, email);
```

#### 索引选择性
```sql
-- 检查字段的选择性（唯一值比例）
SELECT 
    COUNT(DISTINCT status) / COUNT(*) as status_selectivity,
    COUNT(DISTINCT email) / COUNT(*) as email_selectivity,
    COUNT(DISTINCT created_at) / COUNT(*) as created_at_selectivity
FROM users;

-- 选择性高的字段适合创建索引
-- 选择性 > 0.1 通常适合创建索引
```

### 2. 复合索引优化

#### 字段顺序原则
```sql
-- 根据查询模式设计复合索引
-- 查询：WHERE status = ? AND created_at > ? ORDER BY created_at

-- ✅ 正确的索引顺序
CREATE INDEX idx_users_status_created ON users(status, created_at);

-- ❌ 错误的索引顺序
CREATE INDEX idx_users_created_status ON users(created_at, status);
```

#### 覆盖索引设计
```sql
-- 常见查询：SELECT id, name, email FROM users WHERE status = 'active'
-- 创建覆盖索引避免回表
CREATE INDEX idx_users_status_cover ON users(status, id, name, email);

-- 查询计划会显示 "Using index"
EXPLAIN SELECT id, name, email FROM users WHERE status = 'active';
```

### 3. 索引维护

#### 索引使用情况分析
```sql
-- 查看索引使用统计
SELECT 
    TABLE_SCHEMA,
    TABLE_NAME,
    INDEX_NAME,
    CARDINALITY,
    SUB_PART,
    PACKED,
    NULLABLE,
    INDEX_TYPE
FROM information_schema.STATISTICS 
WHERE TABLE_SCHEMA = 'your_database'
ORDER BY TABLE_NAME, SEQ_IN_INDEX;

-- 查看未使用的索引
SELECT 
    object_schema,
    object_name,
    index_name
FROM performance_schema.table_io_waits_summary_by_index_usage 
WHERE index_name IS NOT NULL
    AND count_star = 0
    AND object_schema = 'your_database'
ORDER BY object_schema, object_name;
```

#### 索引碎片整理
```sql
-- 检查索引碎片
SELECT 
    TABLE_SCHEMA,
    TABLE_NAME,
    DATA_LENGTH,
    INDEX_LENGTH,
    DATA_FREE,
    (DATA_FREE / (DATA_LENGTH + INDEX_LENGTH)) * 100 AS fragmentation_percent
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = 'your_database'
    AND DATA_FREE > 0;

-- 重建索引
ALTER TABLE users ENGINE=InnoDB;
-- 或者
OPTIMIZE TABLE users;
```

## 📊 查询优化

### 1. SQL语句优化

#### SELECT优化
```sql
-- ❌ 避免SELECT *
SELECT * FROM users WHERE status = 'active';

-- ✅ 明确指定需要的字段
SELECT id, name, email FROM users WHERE status = 'active';

-- ❌ 避免在WHERE中使用函数
SELECT * FROM orders WHERE YEAR(created_at) = 2024;

-- ✅ 使用范围查询
SELECT * FROM orders 
WHERE created_at >= '2024-01-01' 
    AND created_at < '2025-01-01';
```

#### JOIN优化
```sql
-- ✅ 使用适当的JOIN类型
-- INNER JOIN（性能最好）
SELECT u.name, p.title 
FROM users u 
INNER JOIN posts p ON u.id = p.user_id 
WHERE u.status = 'active';

-- LEFT JOIN（需要时使用）
SELECT u.name, p.title 
FROM users u 
LEFT JOIN posts p ON u.id = p.user_id 
WHERE u.status = 'active';

-- ❌ 避免笛卡尔积
SELECT * FROM users, posts;  -- 危险！

-- ✅ 明确JOIN条件
SELECT * FROM users u INNER JOIN posts p ON u.id = p.user_id;
```

#### 子查询优化
```sql
-- ❌ 相关子查询（性能差）
SELECT * FROM users u 
WHERE EXISTS (
    SELECT 1 FROM orders o 
    WHERE o.user_id = u.id AND o.status = 'completed'
);

-- ✅ 使用JOIN替代
SELECT DISTINCT u.* FROM users u 
INNER JOIN orders o ON u.id = o.user_id 
WHERE o.status = 'completed';

-- ✅ 使用IN替代EXISTS（适用于小结果集）
SELECT * FROM users 
WHERE id IN (
    SELECT DISTINCT user_id FROM orders WHERE status = 'completed'
);
```

### 2. 分页优化

#### 传统分页问题
```sql
-- ❌ 大偏移量分页性能差
SELECT * FROM users ORDER BY id LIMIT 1000000, 20;
```

#### 游标分页
```sql
-- ✅ 使用游标分页
-- 第一页
SELECT * FROM users WHERE id > 0 ORDER BY id LIMIT 20;

-- 下一页（假设上一页最后一条记录的id是20）
SELECT * FROM users WHERE id > 20 ORDER BY id LIMIT 20;
```

#### 计数优化
```sql
-- ❌ 大表计数慢
SELECT COUNT(*) FROM users;

-- ✅ 使用近似计数
SELECT TABLE_ROWS FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = 'your_database' AND TABLE_NAME = 'users';

-- ✅ 缓存计数结果
-- 在应用层缓存总数，定期更新
```

### 3. 批量操作优化

#### 批量插入
```sql
-- ❌ 逐条插入
INSERT INTO users (name, email) VALUES ('User1', 'user1@example.com');
INSERT INTO users (name, email) VALUES ('User2', 'user2@example.com');

-- ✅ 批量插入
INSERT INTO users (name, email) VALUES 
('User1', 'user1@example.com'),
('User2', 'user2@example.com'),
('User3', 'user3@example.com');

-- ✅ 使用LOAD DATA（大量数据）
LOAD DATA INFILE '/path/to/users.csv' 
INTO TABLE users 
FIELDS TERMINATED BY ',' 
LINES TERMINATED BY '\n';
```

#### 批量更新
```sql
-- ❌ 逐条更新
UPDATE users SET status = 'inactive' WHERE id = 1;
UPDATE users SET status = 'inactive' WHERE id = 2;

-- ✅ 批量更新
UPDATE users SET status = 'inactive' WHERE id IN (1, 2, 3, 4, 5);

-- ✅ 使用CASE WHEN进行不同值更新
UPDATE users 
SET status = CASE 
    WHEN id IN (1, 2, 3) THEN 'active'
    WHEN id IN (4, 5, 6) THEN 'inactive'
    ELSE status
END
WHERE id IN (1, 2, 3, 4, 5, 6);
```

## ⚙️ 数据库配置优化

### 1. InnoDB配置

#### 缓冲池配置
```ini
# my.cnf 配置示例

# InnoDB缓冲池大小（建议为物理内存的70-80%）
innodb_buffer_pool_size = 8G

# 缓冲池实例数（大内存服务器）
innodb_buffer_pool_instances = 8

# 日志文件大小
innodb_log_file_size = 1G
innodb_log_files_in_group = 2

# 刷新策略
innodb_flush_log_at_trx_commit = 1  # 安全性最高
# innodb_flush_log_at_trx_commit = 2  # 性能更好，但有数据丢失风险

# IO容量
innodb_io_capacity = 2000
innodb_io_capacity_max = 4000
```

#### 并发配置
```ini
# 最大连接数
max_connections = 1000

# 查询缓存（MySQL 5.7及以下）
query_cache_size = 256M
query_cache_type = 1

# 线程缓存
thread_cache_size = 100

# 表缓存
table_open_cache = 4000
```

### 2. 慢查询日志

#### 启用慢查询日志
```ini
# 启用慢查询日志
slow_query_log = 1
slow_query_log_file = /var/log/mysql/slow.log
long_query_time = 1.0  # 记录执行时间超过1秒的查询

# 记录未使用索引的查询
log_queries_not_using_indexes = 1
```

#### 分析慢查询
```bash
# 使用mysqldumpslow分析慢查询日志
mysqldumpslow -s c -t 10 /var/log/mysql/slow.log  # 按查询次数排序
mysqldumpslow -s t -t 10 /var/log/mysql/slow.log  # 按查询时间排序
```

## 🏗️ 表结构优化

### 1. 数据类型优化

#### 选择合适的数据类型
```sql
-- ✅ 使用合适的整数类型
user_id BIGINT UNSIGNED,      -- 大范围ID
status TINYINT UNSIGNED,      -- 状态值（0-255）
age TINYINT UNSIGNED,         -- 年龄（0-255）

-- ✅ 使用合适的字符串类型
name VARCHAR(50),             -- 固定范围的字符串
description TEXT,             -- 长文本
uuid CHAR(36),               -- 固定长度字符串

-- ✅ 使用DECIMAL存储精确数值
price DECIMAL(10,2),          -- 货币金额

-- ❌ 避免过大的字段长度
description VARCHAR(65535);   -- 过大，应使用TEXT
```

#### 字段属性优化
```sql
-- ✅ 合理使用NOT NULL
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,           -- 必填字段
    email VARCHAR(255) NOT NULL,         -- 必填字段
    phone VARCHAR(20) NULL,              -- 可选字段
    bio TEXT NULL                        -- 可选字段
);

-- ✅ 使用DEFAULT值
status ENUM('active', 'inactive') DEFAULT 'active',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
is_deleted BOOLEAN DEFAULT FALSE
```

### 2. 表分区

#### 范围分区
```sql
-- 按时间分区
CREATE TABLE logs (
    id BIGINT UNSIGNED AUTO_INCREMENT,
    user_id BIGINT UNSIGNED,
    action VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id, created_at)
) PARTITION BY RANGE (YEAR(created_at)) (
    PARTITION p2022 VALUES LESS THAN (2023),
    PARTITION p2023 VALUES LESS THAN (2024),
    PARTITION p2024 VALUES LESS THAN (2025),
    PARTITION p_future VALUES LESS THAN MAXVALUE
);
```

#### 哈希分区
```sql
-- 按用户ID哈希分区
CREATE TABLE user_activities (
    id BIGINT UNSIGNED AUTO_INCREMENT,
    user_id BIGINT UNSIGNED,
    activity_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id, user_id)
) PARTITION BY HASH(user_id) PARTITIONS 8;
```

### 3. 表拆分

#### 垂直拆分
```sql
-- 原表（字段过多）
CREATE TABLE users_all (
    id BIGINT PRIMARY KEY,
    username VARCHAR(50),
    email VARCHAR(255),
    password_hash VARCHAR(255),
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    bio TEXT,
    avatar_url VARCHAR(500),
    preferences JSON,
    -- ... 更多字段
);

-- 拆分后
-- 基础信息表（常用字段）
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    username VARCHAR(50),
    email VARCHAR(255),
    password_hash VARCHAR(255),
    status ENUM('active', 'inactive'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 详细资料表（不常用字段）
CREATE TABLE user_profiles (
    user_id BIGINT PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    bio TEXT,
    avatar_url VARCHAR(500),
    preferences JSON,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

#### 水平拆分
```sql
-- 按用户ID范围拆分
CREATE TABLE users_1 (  -- user_id 1-1000000
    id BIGINT PRIMARY KEY,
    username VARCHAR(50),
    -- ... 其他字段
);

CREATE TABLE users_2 (  -- user_id 1000001-2000000
    id BIGINT PRIMARY KEY,
    username VARCHAR(50),
    -- ... 其他字段
);
```

## 📈 监控和分析

### 1. 性能监控

#### 关键指标监控
```sql
-- 查看当前连接数
SHOW STATUS LIKE 'Threads_connected';

-- 查看查询统计
SHOW STATUS LIKE 'Questions';
SHOW STATUS LIKE 'Queries';

-- 查看慢查询统计
SHOW STATUS LIKE 'Slow_queries';

-- 查看缓冲池使用情况
SHOW STATUS LIKE 'Innodb_buffer_pool%';

-- 查看锁等待情况
SHOW STATUS LIKE 'Innodb_row_lock%';
```

#### 实时监控查询
```sql
-- 查看当前正在执行的查询
SELECT 
    ID,
    USER,
    HOST,
    DB,
    COMMAND,
    TIME,
    STATE,
    INFO
FROM information_schema.PROCESSLIST 
WHERE COMMAND != 'Sleep'
ORDER BY TIME DESC;

-- 查看锁等待情况
SELECT 
    r.trx_id waiting_trx_id,
    r.trx_mysql_thread_id waiting_thread,
    r.trx_query waiting_query,
    b.trx_id blocking_trx_id,
    b.trx_mysql_thread_id blocking_thread,
    b.trx_query blocking_query
FROM information_schema.innodb_lock_waits w
INNER JOIN information_schema.innodb_trx b ON b.trx_id = w.blocking_trx_id
INNER JOIN information_schema.innodb_trx r ON r.trx_id = w.requesting_trx_id;
```

### 2. 查询分析工具

#### EXPLAIN分析
```sql
-- 分析查询执行计划
EXPLAIN SELECT * FROM users WHERE status = 'active' ORDER BY created_at DESC;

-- 详细分析
EXPLAIN FORMAT=JSON SELECT * FROM users WHERE status = 'active';

-- 分析实际执行情况（MySQL 8.0+）
EXPLAIN ANALYZE SELECT * FROM users WHERE status = 'active';
```

#### 执行计划解读
```sql
-- 执行计划关键字段说明
/*
id: 查询序列号
select_type: 查询类型（SIMPLE, PRIMARY, SUBQUERY等）
table: 涉及的表
type: 连接类型（system > const > eq_ref > ref > range > index > ALL）
possible_keys: 可能使用的索引
key: 实际使用的索引
key_len: 索引长度
ref: 索引的引用
rows: 扫描的行数
Extra: 额外信息（Using index, Using filesort等）
*/
```

### 3. 性能基准测试

#### 使用sysbench进行压力测试
```bash
# 准备测试数据
sysbench oltp_read_write \
    --mysql-host=localhost \
    --mysql-user=test \
    --mysql-password=test \
    --mysql-db=testdb \
    --tables=10 \
    --table-size=100000 \
    prepare

# 执行读写混合测试
sysbench oltp_read_write \
    --mysql-host=localhost \
    --mysql-user=test \
    --mysql-password=test \
    --mysql-db=testdb \
    --tables=10 \
    --table-size=100000 \
    --threads=16 \
    --time=60 \
    run

# 清理测试数据
sysbench oltp_read_write \
    --mysql-host=localhost \
    --mysql-user=test \
    --mysql-password=test \
    --mysql-db=testdb \
    --tables=10 \
    cleanup
```

## 🔧 应用层优化

### 1. 连接池管理

#### 连接池配置
```javascript
// Node.js 示例
const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'app_user',
    password: 'password',
    database: 'myapp',
    connectionLimit: 20,        // 最大连接数
    queueLimit: 0,              // 队列限制
    acquireTimeout: 60000,      // 获取连接超时时间
    timeout: 60000,             // 查询超时时间
    reconnect: true,            // 自动重连
    idleTimeout: 300000,        // 空闲连接超时时间
    maxReusableConnections: 100 // 最大可重用连接数
});
```

### 2. 查询缓存

#### 应用层缓存
```javascript
// Redis缓存示例
const redis = require('redis');
const client = redis.createClient();

async function getUserById(userId) {
    // 先从缓存获取
    const cacheKey = `user:${userId}`;
    const cached = await client.get(cacheKey);
    
    if (cached) {
        return JSON.parse(cached);
    }
    
    // 缓存未命中，查询数据库
    const user = await db.query('SELECT * FROM users WHERE id = ?', [userId]);
    
    // 存入缓存，设置过期时间
    await client.setex(cacheKey, 3600, JSON.stringify(user));
    
    return user;
}
```

### 3. 读写分离

#### 主从配置
```javascript
// 读写分离示例
const masterPool = mysql.createPool({
    host: 'master.db.example.com',
    // ... 其他配置
});

const slavePool = mysql.createPool({
    host: 'slave.db.example.com',
    // ... 其他配置
});

function executeQuery(sql, params, isWrite = false) {
    const pool = isWrite ? masterPool : slavePool;
    return pool.execute(sql, params);
}

// 使用示例
const users = await executeQuery('SELECT * FROM users WHERE status = ?', ['active'], false);  // 读操作
await executeQuery('UPDATE users SET last_login = NOW() WHERE id = ?', [userId], true);      // 写操作
```

## 📋 性能优化检查清单

### 数据库层面
- [ ] 为常用查询条件创建索引
- [ ] 复合索引字段顺序合理
- [ ] 删除未使用的索引
- [ ] 字段类型和长度合适
- [ ] 使用NOT NULL和DEFAULT值
- [ ] 配置合适的缓冲池大小
- [ ] 启用慢查询日志

### 查询层面
- [ ] 避免SELECT *
- [ ] 使用LIMIT限制结果集
- [ ] 优化JOIN查询
- [ ] 避免在WHERE中使用函数
- [ ] 使用批量操作替代循环
- [ ] 实现合理的分页策略

### 应用层面
- [ ] 配置连接池
- [ ] 实现查询缓存
- [ ] 考虑读写分离
- [ ] 监控数据库性能
- [ ] 定期分析慢查询

## ⚠️ 注意事项

### 1. 优化原则
- **测量优先**：先测量性能，再进行优化
- **渐进式优化**：一次优化一个方面，观察效果
- **权衡取舍**：性能与维护性之间的平衡
- **监控持续**：持续监控优化效果

### 2. 常见误区
- 过度索引：索引过多影响写入性能
- 过早优化：在没有性能问题时进行复杂优化
- 忽略业务特点：不考虑实际使用场景
- 缺乏监控：优化后不监控效果

### 3. 安全考虑
- 优化操作可能影响生产环境
- 大表结构变更需要在维护窗口进行
- 备份数据后再进行重大优化
- 准备回滚方案

## 📞 获取帮助

如果在性能优化过程中遇到问题：
- 📖 查看 [表设计标准](./table-design-standards.md)
- 📊 使用性能监控工具分析瓶颈
- 🔧 在测试环境验证优化效果
- 📝 记录优化过程和结果

---

**重要提醒**：数据库性能优化是一个持续的过程，需要根据业务发展和数据增长不断调整策略！
