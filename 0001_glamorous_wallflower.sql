CREATE TABLE `aiInsightMessages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`role` enum('user','assistant') NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `aiInsightMessages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `businessMetrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`metricType` enum('revenue','users','conversions','performance') NOT NULL,
	`value` int NOT NULL,
	`targetValue` int NOT NULL,
	`recordedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `businessMetrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `kpiAlerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(160) NOT NULL,
	`metricType` enum('revenue','users','conversions','performance') NOT NULL,
	`direction` enum('below','above') NOT NULL DEFAULT 'below',
	`threshold` int NOT NULL,
	`isActive` boolean NOT NULL DEFAULT true,
	`isRead` boolean NOT NULL DEFAULT false,
	`lastTriggeredAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `kpiAlerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `savedReports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(160) NOT NULL,
	`description` text NOT NULL,
	`reportType` enum('performance','growth','operations','executive') NOT NULL,
	`status` enum('draft','ready','scheduled','archived') NOT NULL DEFAULT 'draft',
	`lastRunAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `savedReports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userPreferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`defaultDateRange` enum('7d','30d','90d') NOT NULL DEFAULT '30d',
	`dashboardDensity` enum('comfortable','compact') NOT NULL DEFAULT 'comfortable',
	`emailNotifications` boolean NOT NULL DEFAULT true,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userPreferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `userPreferences_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('analyst','admin') NOT NULL DEFAULT 'analyst';--> statement-breakpoint
ALTER TABLE `aiInsightMessages` ADD CONSTRAINT `aiInsightMessages_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `businessMetrics` ADD CONSTRAINT `businessMetrics_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `kpiAlerts` ADD CONSTRAINT `kpiAlerts_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `savedReports` ADD CONSTRAINT `savedReports_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `userPreferences` ADD CONSTRAINT `userPreferences_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;