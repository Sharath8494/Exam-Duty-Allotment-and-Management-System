-- MySQL dump 10.13  Distrib 8.0.40, for Linux (x86_64)
--
-- Host: localhost    Database: eds
-- ------------------------------------------------------
-- Server version	8.0.40

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `exam_dates`
--

DROP TABLE IF EXISTS `exam_dates`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_dates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `exam_id` int NOT NULL,
  `exam_date` date NOT NULL,
  `exam_duty_count` int NOT NULL,
  `reliever_duty_count` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `exam_id` (`exam_id`),
  CONSTRAINT `exam_dates_ibfk_1` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_dates`
--

LOCK TABLES `exam_dates` WRITE;
/*!40000 ALTER TABLE `exam_dates` DISABLE KEYS */;
INSERT INTO `exam_dates` VALUES (1,3,'2025-04-28',0,0,'2025-04-26 06:27:38'),(2,3,'2025-04-29',0,0,'2025-04-26 06:27:38'),(3,4,'2025-04-28',0,0,'2025-04-26 06:29:34'),(4,4,'2025-04-29',0,0,'2025-04-26 06:29:34'),(5,5,'2025-04-28',10,10,'2025-04-26 06:32:36'),(6,5,'2025-04-29',10,10,'2025-04-26 06:32:36'),(7,7,'2025-04-28',10,10,'2025-04-26 06:43:32'),(8,7,'2025-04-29',10,10,'2025-04-26 06:43:32'),(9,8,'2025-04-29',122,123,'2025-04-26 07:00:49');
/*!40000 ALTER TABLE `exam_dates` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exams`
--

DROP TABLE IF EXISTS `exams`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exams` (
  `id` int NOT NULL AUTO_INCREMENT,
  `exam_id` varchar(50) NOT NULL,
  `exam_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `exam_id` (`exam_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exams`
--

LOCK TABLES `exams` WRITE;
/*!40000 ALTER TABLE `exams` DISABLE KEYS */;
INSERT INTO `exams` VALUES (1,'Test301','Testapi','2025-04-26 06:24:55'),(3,'Test302','Testapi','2025-04-26 06:27:38'),(4,'Test303','Testapi3','2025-04-26 06:29:34'),(5,'Test304','Testapi3','2025-04-26 06:32:36'),(6,'Test305','Testapi3','2025-04-26 06:42:36'),(7,'Test306','Testapi3','2025-04-26 06:43:32'),(8,'test200','test2001','2025-04-26 07:00:49');
/*!40000 ALTER TABLE `exams` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','faculty','examdutyofficer','principal') DEFAULT 'faculty',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `phone` varchar(15) DEFAULT NULL,
  `profile_picture` varchar(500) DEFAULT NULL,
  `department` varchar(100) DEFAULT NULL,
  `is_email_verified` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Test User','testuser@example.com','$2b$10$bsFXsh4Px/R2odYM/kwUjupjv2AQN7HISJF/0T8x7jaAW9vtmGOru','faculty','2025-04-24 08:30:28','9876543211','uploads/profile_pictures/testuser.jpg','Computer Science',0),(4,'Admin User','admin@example.com','$2b$10$DdTMl0JKrifO7YkyRQYKYuCoTD8o130LGiwNJurTMwY1Ieq3/sBNW','admin','2025-04-28 04:49:01','9999999999','uploads/profile/adminpic.png','Administration',0),(5,'Sanketh','23ca085.sanketh@sjec.ac.in','$2b$10$p36ikhLWRpDZZpIiY/yl2.DJPmtruw8FCV.AXxPHBto8kGV9Gjbqq','faculty','2025-05-04 15:35:13','9800324244',NULL,'mca',0),(12,'Dhanush','dhan@gmail.com','$2b$10$f8sA4zC3fHOJaq56mHeCg.KNA1ZH4MMm0uQ.DZtlOUjiy50BlumNa','admin','2025-05-04 16:29:53','9800324244',NULL,'EC',0);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-05-13 12:00:56
