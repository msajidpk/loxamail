-- CreateTable
CREATE TABLE `SeoSettings` (
    `id` VARCHAR(36) NOT NULL DEFAULT 'default',
    `siteName` VARCHAR(191) NOT NULL,
    `defaultDescription` TEXT NOT NULL,
    `canonicalUrl` VARCHAR(255) NOT NULL,
    `googleVerification` VARCHAR(255) NULL,
    `bingVerification` VARCHAR(255) NULL,
    `yandexVerification` VARCHAR(255) NULL,
    `ga4MeasurementId` VARCHAR(100) NULL,
    `headCode` TEXT NULL,
    `bodyCode` TEXT NULL,
    `robotsExtra` TEXT NULL,
    `updatedAt` DATETIME(3) NOT NULL,
    `updatedByUserId` VARCHAR(36) NULL,

    INDEX `SeoSettings_updatedByUserId_idx`(`updatedByUserId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SeoPage` (
    `id` VARCHAR(36) NOT NULL,
    `path` VARCHAR(255) NOT NULL,
    `title` VARCHAR(255) NULL,
    `description` TEXT NULL,
    `canonicalUrl` VARCHAR(255) NULL,
    `indexable` BOOLEAN NOT NULL DEFAULT true,
    `follow` BOOLEAN NOT NULL DEFAULT true,
    `ogTitle` VARCHAR(255) NULL,
    `ogDescription` TEXT NULL,
    `ogImage` VARCHAR(500) NULL,
    `jsonLd` TEXT NULL,
    `headCode` TEXT NULL,
    `bodyCode` TEXT NULL,
    `updatedAt` DATETIME(3) NOT NULL,
    `updatedByUserId` VARCHAR(36) NULL,

    UNIQUE INDEX `SeoPage_path_key`(`path`),
    INDEX `SeoPage_updatedByUserId_idx`(`updatedByUserId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SitemapEntry` (
    `id` VARCHAR(36) NOT NULL,
    `path` VARCHAR(255) NOT NULL,
    `included` BOOLEAN NOT NULL DEFAULT true,
    `changeFrequency` ENUM('ALWAYS', 'HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY', 'NEVER') NOT NULL DEFAULT 'MONTHLY',
    `priority` DECIMAL(3, 2) NOT NULL DEFAULT 0.5,
    `lastModified` DATETIME(3) NULL,
    `isCustom` BOOLEAN NOT NULL DEFAULT false,
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `SitemapEntry_path_key`(`path`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `SeoSettings` ADD CONSTRAINT `SeoSettings_updatedByUserId_fkey` FOREIGN KEY (`updatedByUserId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SeoPage` ADD CONSTRAINT `SeoPage_updatedByUserId_fkey` FOREIGN KEY (`updatedByUserId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- Seed default global settings
INSERT INTO `SeoSettings` (
    `id`,
    `siteName`,
    `defaultDescription`,
    `canonicalUrl`,
    `updatedAt`
) VALUES (
    'default',
    'LoxaMail',
    'Business email and Microsoft 365 solutions with professional setup, migration, security and ongoing support.',
    'https://loxamail.com',
    NOW(3)
);
