<?php
/* ============================================================
   setup_db.php
   Run ONCE in browser: http://localhost/fitpro_fixed/php/setup_db.php
   Creates the fitpro_db database and all tables.
   ============================================================ */

$host    = 'localhost';
$user    = 'root';
$pass    = '';         // Change if you set a MySQL root password

try {
    // Connect without selecting a database first
    $pdo = new PDO("mysql:host=$host;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);

    // Create database
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `fitpro_db`
                DEFAULT CHARACTER SET utf8mb4
                DEFAULT COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `fitpro_db`");

    // ── USERS ─────────────────────────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `users` (
        `id`         INT AUTO_INCREMENT PRIMARY KEY,
        `fullname`   VARCHAR(120) NOT NULL,
        `email`      VARCHAR(191) NOT NULL UNIQUE,
        `password`   VARCHAR(255) NOT NULL,
        `role`       ENUM('user','trainer','admin') DEFAULT 'user',
        `age`        TINYINT UNSIGNED DEFAULT NULL,
        `weight`     DECIMAL(5,2) DEFAULT NULL COMMENT 'kg',
        `height`     DECIMAL(5,2) DEFAULT NULL COMMENT 'cm',
        `goal`       VARCHAR(60)  DEFAULT 'maintain',
        `avatar_url` VARCHAR(512) DEFAULT NULL,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB");

    // ── WORKOUTS ──────────────────────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `workouts` (
        `id`          INT AUTO_INCREMENT PRIMARY KEY,
        `user_id`     INT NOT NULL,
        `title`       VARCHAR(150) NOT NULL,
        `category`    VARCHAR(80)  DEFAULT NULL,
        `duration_min`SMALLINT UNSIGNED DEFAULT NULL,
        `calories`    SMALLINT UNSIGNED DEFAULT NULL,
        `notes`       TEXT DEFAULT NULL,
        `workout_date`DATE DEFAULT NULL,
        `created_at`  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB");

    // ── WORKOUT EXERCISES ─────────────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `workout_exercises` (
        `id`          INT AUTO_INCREMENT PRIMARY KEY,
        `workout_id`  INT NOT NULL,
        `exercise_name` VARCHAR(120) NOT NULL,
        `sets`        TINYINT UNSIGNED DEFAULT NULL,
        `reps`        TINYINT UNSIGNED DEFAULT NULL,
        `weight_kg`   DECIMAL(6,2)    DEFAULT NULL,
        `duration_sec`SMALLINT UNSIGNED DEFAULT NULL,
        FOREIGN KEY (`workout_id`) REFERENCES `workouts`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB");

    // ── NUTRITION LOGS ────────────────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `nutrition_logs` (
        `id`           INT AUTO_INCREMENT PRIMARY KEY,
        `user_id`      INT NOT NULL,
        `food_name`    VARCHAR(150) NOT NULL,
        `meal_type`    ENUM('breakfast','lunch','dinner','snack') DEFAULT 'snack',
        `calories`     SMALLINT UNSIGNED DEFAULT NULL,
        `protein_g`    DECIMAL(6,2) DEFAULT NULL,
        `carbs_g`      DECIMAL(6,2) DEFAULT NULL,
        `fat_g`        DECIMAL(6,2) DEFAULT NULL,
        `log_date`     DATE DEFAULT NULL,
        `created_at`   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB");

    // ── PROGRESS / BODY METRICS ───────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `progress_logs` (
        `id`           INT AUTO_INCREMENT PRIMARY KEY,
        `user_id`      INT NOT NULL,
        `weight_kg`    DECIMAL(5,2) DEFAULT NULL,
        `body_fat_pct` DECIMAL(4,2) DEFAULT NULL,
        `chest_cm`     DECIMAL(5,2) DEFAULT NULL,
        `waist_cm`     DECIMAL(5,2) DEFAULT NULL,
        `hips_cm`      DECIMAL(5,2) DEFAULT NULL,
        `biceps_cm`    DECIMAL(5,2) DEFAULT NULL,
        `log_date`     DATE NOT NULL,
        `notes`        TEXT DEFAULT NULL,
        `created_at`   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB");

    // ── HABITS ────────────────────────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `habits` (
        `id`           INT AUTO_INCREMENT PRIMARY KEY,
        `user_id`      INT NOT NULL,
        `name`         VARCHAR(120) NOT NULL,
        `icon`         VARCHAR(10)  DEFAULT '✅',
        `target_days`  TINYINT UNSIGNED DEFAULT 7,
        `created_at`   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB");

    $pdo->exec("CREATE TABLE IF NOT EXISTS `habit_logs` (
        `id`           INT AUTO_INCREMENT PRIMARY KEY,
        `habit_id`     INT NOT NULL,
        `log_date`     DATE NOT NULL,
        `completed`    TINYINT(1) DEFAULT 1,
        UNIQUE KEY `habit_date` (`habit_id`, `log_date`),
        FOREIGN KEY (`habit_id`) REFERENCES `habits`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB");

    // ── CHAT HISTORY ──────────────────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `chat_history` (
        `id`           INT AUTO_INCREMENT PRIMARY KEY,
        `user_id`      INT DEFAULT NULL,
        `session_id`   VARCHAR(64) DEFAULT NULL,
        `role`         ENUM('user','assistant') NOT NULL,
        `content`      TEXT NOT NULL,
        `created_at`   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX `idx_session` (`session_id`),
        INDEX `idx_user`    (`user_id`)
    ) ENGINE=InnoDB");

    // ── REWARDS ───────────────────────────────────────────
    $pdo->exec("CREATE TABLE IF NOT EXISTS `user_rewards` (
        `id`           INT AUTO_INCREMENT PRIMARY KEY,
        `user_id`      INT NOT NULL,
        `reward_name`  VARCHAR(120) NOT NULL,
        `points`       SMALLINT UNSIGNED DEFAULT 0,
        `earned_at`    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB");

    echo "<h2 style='color:green;font-family:sans-serif'>✅ Database setup complete!</h2>";
    echo "<p style='font-family:sans-serif'>Database <strong>fitpro_db</strong> and all tables created successfully.</p>";
    echo "<p style='font-family:sans-serif'>Tables created: <code>users, workouts, workout_exercises, nutrition_logs, progress_logs, habits, habit_logs, chat_history, user_rewards</code></p>";
    echo "<p style='font-family:sans-serif'><strong>Next step:</strong> Delete or rename this file after setup for security.</p>";

} catch (PDOException $e) {
    echo "<h2 style='color:red;font-family:sans-serif'>❌ Setup failed</h2>";
    echo "<pre style='font-family:sans-serif'>" . htmlspecialchars($e->getMessage()) . "</pre>";
    echo "<p style='font-family:sans-serif'>Make sure XAMPP's MySQL service is running.</p>";
}
