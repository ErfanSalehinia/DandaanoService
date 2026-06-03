IF DB_ID(N'dandaanoform') IS NULL
BEGIN
  CREATE DATABASE dandaanoform;
END
GO

USE dandaanoform;
GO

IF SUSER_ID(N'Erfan') IS NULL
BEGIN
  CREATE LOGIN Erfan WITH PASSWORD = '134679', CHECK_POLICY = OFF;
END
GO

IF DATABASE_PRINCIPAL_ID(N'Erfan') IS NULL
BEGIN
  CREATE USER Erfan FOR LOGIN Erfan;
END
GO

ALTER ROLE db_datareader ADD MEMBER Erfan;
ALTER ROLE db_datawriter ADD MEMBER Erfan;
GO

IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.Users (
    id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    username NVARCHAR(100) NOT NULL UNIQUE,
    passwordHash NVARCHAR(255) NOT NULL,
    role NVARCHAR(20) NOT NULL,
    fullName NVARCHAR(200) NOT NULL,
    mobile NVARCHAR(50) NOT NULL,
    isActive BIT NOT NULL CONSTRAINT DF_Users_isActive DEFAULT (1),
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_Users_createdAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_Users_Role CHECK (role IN ('Doctor', 'Staff', 'Expert', 'Admin'))
  );
END
GO

IF EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Users_Role')
BEGIN
  ALTER TABLE dbo.Users DROP CONSTRAINT CK_Users_Role;
  ALTER TABLE dbo.Users
  ADD CONSTRAINT CK_Users_Role CHECK (role IN ('Doctor', 'Staff', 'Expert', 'Admin'));
END
GO

IF OBJECT_ID(N'dbo.RepairForms', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.RepairForms (
    id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    doctorId INT NULL,
    trackingNumber NVARCHAR(50) NULL,
    internalOrderNo NVARCHAR(50) NULL,
    assignedTechnicianName NVARCHAR(200) NULL,
    receptionDate NVARCHAR(50) NULL,
    receiverName NVARCHAR(200) NULL,
    referralSales NVARCHAR(200) NULL,
    internalCode NVARCHAR(50) NULL,
    receptionDepartment NVARCHAR(200) NULL,
    casePriority NVARCHAR(50) NULL,
    receiveMethod NVARCHAR(100) NULL,
    status NVARCHAR(100) NOT NULL CONSTRAINT DF_RepairForms_status DEFAULT (N'در حال بررسی'),
    dentistName NVARCHAR(200) NOT NULL,
    clinicName NVARCHAR(200) NULL,
    mobile NVARCHAR(50) NOT NULL,
    phone NVARCHAR(50) NULL,
    address NVARCHAR(MAX) NULL,
    deviceType NVARCHAR(100) NULL,
    brand NVARCHAR(100) NULL,
    model NVARCHAR(100) NULL,
    serialNumber NVARCHAR(100) NULL,
    customerIssue NVARCHAR(MAX) NULL,
    estimatedCost NVARCHAR(100) NULL,
    estimatedDelivery NVARCHAR(100) NULL,
    payload NVARCHAR(MAX) NOT NULL,
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_RepairForms_createdAt DEFAULT SYSUTCDATETIME(),
    updatedAt DATETIME2 NULL
  );
END
GO

IF COL_LENGTH('dbo.RepairForms', 'internalOrderNo') IS NULL
BEGIN
  ALTER TABLE dbo.RepairForms ADD internalOrderNo NVARCHAR(50) NULL;
END
GO

IF COL_LENGTH('dbo.RepairForms', 'assignedTechnicianName') IS NULL
BEGIN
  ALTER TABLE dbo.RepairForms ADD assignedTechnicianName NVARCHAR(200) NULL;
END
GO

IF COL_LENGTH('dbo.RepairForms', 'updatedAt') IS NULL
BEGIN
  ALTER TABLE dbo.RepairForms ADD updatedAt DATETIME2 NULL;
END
GO

IF OBJECT_ID(N'dbo.RepairFormStatusHistory', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.RepairFormStatusHistory (
    id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    repairFormId INT NOT NULL,
    fromStatus NVARCHAR(100) NULL,
    toStatus NVARCHAR(100) NULL,
    changedByUserId INT NOT NULL,
    note NVARCHAR(MAX) NULL,
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_RepairFormStatusHistory_createdAt DEFAULT SYSUTCDATETIME()
  );
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_RepairFormStatusHistory_RepairForms')
BEGIN
  ALTER TABLE dbo.RepairFormStatusHistory
  ADD CONSTRAINT FK_RepairFormStatusHistory_RepairForms FOREIGN KEY (repairFormId) REFERENCES dbo.RepairForms(id);
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_RepairFormStatusHistory_Users')
BEGIN
  ALTER TABLE dbo.RepairFormStatusHistory
  ADD CONSTRAINT FK_RepairFormStatusHistory_Users FOREIGN KEY (changedByUserId) REFERENCES dbo.Users(id);
END
GO

IF COL_LENGTH('dbo.RepairForms', 'doctorId') IS NULL
BEGIN
  ALTER TABLE dbo.RepairForms ADD doctorId INT NULL;
END
GO

IF COL_LENGTH('dbo.RepairForms', 'status') IS NULL
BEGIN
  ALTER TABLE dbo.RepairForms ADD status NVARCHAR(100) NULL;
END
GO

IF COL_LENGTH('dbo.RepairForms', 'caseStatus') IS NOT NULL
BEGIN
  UPDATE dbo.RepairForms
  SET status = ISNULL(status, caseStatus)
  WHERE status IS NULL;
END
GO

UPDATE dbo.RepairForms SET status = N'در حال بررسی' WHERE status IS NULL;
GO

IF NOT EXISTS (
  SELECT 1 FROM sys.default_constraints dc
  JOIN sys.columns c ON c.default_object_id = dc.object_id
  JOIN sys.tables t ON t.object_id = c.object_id
  WHERE t.name = 'RepairForms' AND c.name = 'status'
)
BEGIN
  ALTER TABLE dbo.RepairForms
  ADD CONSTRAINT DF_RepairForms_status DEFAULT (N'در حال بررسی') FOR status;
END
GO

IF EXISTS (
  SELECT 1 FROM sys.columns c
  JOIN sys.tables t ON t.object_id = c.object_id
  WHERE t.name = 'RepairForms' AND c.name = 'status' AND c.is_nullable = 1
)
BEGIN
  ALTER TABLE dbo.RepairForms ALTER COLUMN status NVARCHAR(100) NOT NULL;
END
GO

UPDATE dbo.RepairForms SET dentistName = N'نامشخص' WHERE dentistName IS NULL;
UPDATE dbo.RepairForms SET mobile = N'نامشخص' WHERE mobile IS NULL;
GO

IF EXISTS (
  SELECT 1 FROM sys.columns c
  JOIN sys.tables t ON t.object_id = c.object_id
  WHERE t.name = 'RepairForms' AND c.name = 'dentistName' AND c.is_nullable = 1
)
BEGIN
  ALTER TABLE dbo.RepairForms ALTER COLUMN dentistName NVARCHAR(200) NOT NULL;
END
GO

IF EXISTS (
  SELECT 1 FROM sys.columns c
  JOIN sys.tables t ON t.object_id = c.object_id
  WHERE t.name = 'RepairForms' AND c.name = 'mobile' AND c.is_nullable = 1
)
BEGIN
  ALTER TABLE dbo.RepairForms ALTER COLUMN mobile NVARCHAR(50) NOT NULL;
END
GO

IF NOT EXISTS (
  SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_RepairForms_Users_Doctor'
)
BEGIN
  ALTER TABLE dbo.RepairForms
  ADD CONSTRAINT FK_RepairForms_Users_Doctor FOREIGN KEY (doctorId) REFERENCES dbo.Users(id);
END
GO

-- Seed users: password = 123456
IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE username = N'doctor1')
BEGIN
  INSERT INTO dbo.Users (username, passwordHash, role, fullName, mobile)
  VALUES (N'doctor1', N'$2b$10$2jTxWFQLaQjGFW8v/7yB8eEFWfH9B4r2nAgi5vG4pQhojLFfZB9tW', N'Doctor', N'دکتر نمونه', N'09120000000');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE username = N'expert1')
BEGIN
  INSERT INTO dbo.Users (username, passwordHash, role, fullName, mobile)
  VALUES (N'expert1', N'$2b$10$2jTxWFQLaQjGFW8v/7yB8eEFWfH9B4r2nAgi5vG4pQhojLFfZB9tW', N'Expert', N'کارشناس نمونه', N'09129999999');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE username = N'staff1')
BEGIN
  INSERT INTO dbo.Users (username, passwordHash, role, fullName, mobile)
  VALUES (N'staff1', N'$2b$10$2jTxWFQLaQjGFW8v/7yB8eEFWfH9B4r2nAgi5vG4pQhojLFfZB9tW', N'Staff', N'مسئول پذیرش', N'09123333333');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Users WHERE username = N'admin1')
BEGIN
  INSERT INTO dbo.Users (username, passwordHash, role, fullName, mobile)
  VALUES (N'admin1', N'$2b$10$2jTxWFQLaQjGFW8v/7yB8eEFWfH9B4r2nAgi5vG4pQhojLFfZB9tW', N'Admin', N'ادمین سیستم', N'09121111111');
END
GO
