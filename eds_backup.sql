-- MySQL dump 10.13  Distrib 8.0.41, for Linux (x86_64)
--
-- Host: localhost    Database: eds
-- ------------------------------------------------------
-- Server version	8.0.41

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
-- Table structure for table `exam_availability`
--

DROP TABLE IF EXISTS `exam_availability`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_availability` (
  `availability_id` int NOT NULL AUTO_INCREMENT,
  `exam_id` varchar(50) NOT NULL,
  `exam_date` date NOT NULL,
  `user_id` varchar(100) NOT NULL,
  `availability_status` enum('Available','Not Available') NOT NULL DEFAULT 'Not Available',
  `reason` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`availability_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_availability`
--

LOCK TABLES `exam_availability` WRITE;
/*!40000 ALTER TABLE `exam_availability` DISABLE KEYS */;
/*!40000 ALTER TABLE `exam_availability` ENABLE KEYS */;
UNLOCK TABLES;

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
  `session` enum('morning','afternoon') DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `exam_id` (`exam_id`),
  CONSTRAINT `exam_dates_ibfk_1` FOREIGN KEY (`exam_id`) REFERENCES `exams` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_dates`
--

LOCK TABLES `exam_dates` WRITE;
/*!40000 ALTER TABLE `exam_dates` DISABLE KEYS */;
INSERT INTO `exam_dates` VALUES (26,19,'2025-07-12',5,10,'2025-06-21 12:47:22','morning'),(27,21,'2025-07-07',8,7,'2025-06-21 15:17:40','morning'),(28,23,'2025-07-05',6,7,'2025-06-23 06:56:17','afternoon'),(29,23,'2025-06-30',17,17,'2025-06-23 06:56:17','morning'),(30,23,'2025-07-10',9,7,'2025-06-23 06:56:17','morning');
/*!40000 ALTER TABLE `exam_dates` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exam_selections`
--

DROP TABLE IF EXISTS `exam_selections`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_selections` (
  `selection_id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(100) NOT NULL,
  `exam_id` varchar(50) NOT NULL,
  `exam_date` date NOT NULL,
  `duty_type` enum('Exam Duty','Reliever Duty') NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `session` enum('morning','afternoon') DEFAULT NULL,
  PRIMARY KEY (`selection_id`)
) ENGINE=InnoDB AUTO_INCREMENT=94 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_selections`
--

LOCK TABLES `exam_selections` WRITE;
/*!40000 ALTER TABLE `exam_selections` DISABLE KEYS */;
INSERT INTO `exam_selections` VALUES (88,'16','test@2','2025-07-12','Exam Duty','2025-06-26 04:55:26','morning'),(89,'16','test3','2025-07-07','Exam Duty','2025-06-26 04:55:32','morning'),(90,'16','test4','2025-06-30','Exam Duty','2025-06-26 04:55:32','morning'),(91,'16','test4','2025-07-05','Reliever Duty','2025-06-26 05:44:04','afternoon'),(92,'17','test4','2025-07-05','Reliever Duty','2025-06-26 05:44:16','afternoon'),(93,'17','test@2','2025-07-12','Exam Duty','2025-06-26 06:34:05','morning');
/*!40000 ALTER TABLE `exam_selections` ENABLE KEYS */;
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
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exams`
--

LOCK TABLES `exams` WRITE;
/*!40000 ALTER TABLE `exams` DISABLE KEYS */;
INSERT INTO `exams` VALUES (19,'test@2','sem','2025-06-21 12:47:22'),(21,'test3','sem2','2025-06-21 15:17:40'),(23,'test4','sem3','2025-06-23 06:56:17');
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
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (14,'admin','admin@gmail.com','$2b$10$oEhcGC3ph.mvUb1xZeuc0uhNtDBjvdExlW.Am8c8aAyEAUkS/wwdS','admin','2025-05-31 03:47:41','9800324244',NULL,'mca',0),(15,'faculty','faculty@gmail.com','$2b$10$/tLTsRYcdQV39pKHktNiNuXDi2E6mHtSqAwgMhghOG/VPj9Me..V2','faculty','2025-05-31 03:48:39','6578909878',NULL,'mca',0),(16,'Arjun','arjun@gmail.com','$2b$10$mOTAvzciWkQFmhV/e71sueAgy.InWLCfMYE9M6A4cAIwSzAsSAoGu','faculty','2025-06-23 02:36:35','9800324244',NULL,'mca',0),(17,'Praneeth','praneeth@gmail.com','$2b$10$lhDdgdU6xd1e8.zlBLKvLOq1t3fyOlPvQqD0DrqxnATSxvT2/8S4q','faculty','2025-06-23 02:37:17','6578909878',NULL,'mca',0),(18,'Sanketh','sanketh@gmail.com','$2b$10$xPviwO/ZTxrphHuOlHr6ieUIIGgL77v.2DCiekh7Rz3vvb1SteYY6','faculty','2025-06-23 07:09:44','9800324244',NULL,'MCA',0);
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

-- Dump completed on 2025-07-02 10:51:17
