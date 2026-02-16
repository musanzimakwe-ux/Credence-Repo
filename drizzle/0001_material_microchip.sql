CREATE TABLE `courseReviewers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`courseId` int NOT NULL,
	`reviewerId` int NOT NULL,
	`reviewerCategory` enum('subject_matter_expert','pedagogical_expert','industry_practitioner','emerging_market_expert') NOT NULL,
	`status` enum('invited','accepted','declined','completed','suspended') DEFAULT 'invited',
	`score` decimal(5,2),
	`reviewContent` text,
	`rubricScores` text,
	`crdEarned` decimal(10,2) DEFAULT '0.00',
	`reviewedAt` timestamp,
	`invitedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `courseReviewers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`creatorId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`field` varchar(100) NOT NULL,
	`subfield` varchar(100),
	`duration` int NOT NULL,
	`level` enum('foundation','professional','specialist') NOT NULL,
	`price` decimal(10,2) NOT NULL,
	`priceInCrd` decimal(18,2),
	`learningOutcomes` text,
	`modules` text,
	`practicalActions` text,
	`status` enum('draft','submitted','vetting','accreditation','accredited','rejected','archived') DEFAULT 'draft',
	`accreditationStatus` enum('pending','accredited','accredited_with_revisions','rejected'),
	`aiVettingScore` decimal(5,2),
	`plagiarismScore` decimal(5,2),
	`qualityScore` decimal(5,2),
	`fidelityScore` decimal(5,2),
	`noveltyScore` decimal(5,2),
	`averageRating` decimal(3,2),
	`enrollmentCount` int DEFAULT 0,
	`blockchainHash` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`publishedAt` timestamp,
	CONSTRAINT `courses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `crdTransactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fromUserId` int,
	`toUserId` int NOT NULL,
	`amount` decimal(18,2) NOT NULL,
	`transactionType` enum('review_reward','course_purchase','aggregation_fee','staking','slashing','bonus','transfer') NOT NULL,
	`referenceId` int,
	`referenceType` varchar(50),
	`description` text,
	`blockchainHash` varchar(255),
	`status` enum('pending','completed','failed','reversed') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	CONSTRAINT `crdTransactions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `credentials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`learnerId` int NOT NULL,
	`courseId` int,
	`degreeId` int,
	`credentialType` enum('course_completion','degree_completion','learning_pathway','specialization') NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`issuedBy` int NOT NULL,
	`blockchainHash` varchar(255) NOT NULL,
	`blockchainNetwork` varchar(50) DEFAULT 'polygon',
	`credentialUrl` varchar(512),
	`verificationUrl` varchar(512),
	`qrCode` varchar(512),
	`issuedAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp,
	`revokedAt` timestamp,
	`metadata` text,
	CONSTRAINT `credentials_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `degreeEnrollments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`learnerId` int NOT NULL,
	`degreeId` int NOT NULL,
	`status` enum('enrolled','in_progress','completed','dropped') DEFAULT 'enrolled',
	`progressPercentage` int DEFAULT 0,
	`completedCourses` int DEFAULT 0,
	`totalCourses` int NOT NULL,
	`degreeCredentialIssued` boolean DEFAULT false,
	`degreeCredentialUrl` varchar(512),
	`blockchainDegreeHash` varchar(255),
	`enrolledAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `degreeEnrollments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `degrees` (
	`id` int AUTO_INCREMENT NOT NULL,
	`institutionId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`field` varchar(100) NOT NULL,
	`totalDuration` int NOT NULL,
	`requiredCourses` text,
	`learningOutcomes` text,
	`aggregationFee` decimal(10,2) NOT NULL,
	`status` enum('draft','active','archived') DEFAULT 'draft',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `degrees_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `enrollments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`learnerId` int NOT NULL,
	`courseId` int NOT NULL,
	`status` enum('enrolled','in_progress','completed','dropped','suspended') DEFAULT 'enrolled',
	`progressPercentage` int DEFAULT 0,
	`completedModules` int DEFAULT 0,
	`totalModules` int NOT NULL,
	`practicalActionsCompleted` text,
	`certificateIssued` boolean DEFAULT false,
	`certificateUrl` varchar(512),
	`blockchainCredentialHash` varchar(255),
	`enrolledAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `enrollments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `institutionalProposals` (
	`id` int AUTO_INCREMENT NOT NULL,
	`enquiryId` int NOT NULL,
	`institutionId` int NOT NULL,
	`degreeId` int,
	`proposedCourses` text,
	`gapCourses` text,
	`aggregationFee` decimal(10,2) NOT NULL,
	`timeline` int NOT NULL,
	`status` enum('proposed','accepted','rejected','in_progress','completed') DEFAULT 'proposed',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`respondedAt` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `institutionalProposals_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `learnerEnquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`learnerId` int NOT NULL,
	`desiredDegree` varchar(255) NOT NULL,
	`field` varchar(100) NOT NULL,
	`background` text,
	`geographicPreference` varchar(100),
	`languagePreference` varchar(50),
	`budget` decimal(10,2),
	`status` enum('active','matched','closed') DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `learnerEnquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `userType` enum('learner','creator','institution','reviewer','employer') DEFAULT 'learner' NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `bio` text;--> statement-breakpoint
ALTER TABLE `users` ADD `profileImageUrl` varchar(512);--> statement-breakpoint
ALTER TABLE `users` ADD `credentials` text;--> statement-breakpoint
ALTER TABLE `users` ADD `reputationScore` decimal(5,2) DEFAULT '0.00';--> statement-breakpoint
ALTER TABLE `users` ADD `crdBalance` decimal(18,2) DEFAULT '0.00';