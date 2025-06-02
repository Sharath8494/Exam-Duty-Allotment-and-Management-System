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
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_dates`
--

LOCK TABLES `exam_dates` WRITE;
/*!40000 ALTER TABLE `exam_dates` DISABLE KEYS */;
INSERT INTO `exam_dates` VALUES (12,11,'2025-06-09',10,10,'2025-05-31 04:17:02'),(13,11,'2025-06-10',10,10,'2025-05-31 04:17:02'),(14,11,'2025-06-11',10,10,'2025-05-31 04:17:02'),(15,12,'2025-06-09',10,10,'2025-06-02 04:58:08'),(16,12,'2025-06-10',10,10,'2025-06-02 04:58:08'),(17,12,'2025-06-11',10,10,'2025-06-02 04:58:08'),(18,13,'2025-06-30',23,30,'2025-06-02 05:17:32'),(19,13,'2025-07-01',12,12,'2025-06-02 05:17:33'),(20,13,'2025-07-02',12,14,'2025-06-02 05:17:33');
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
  PRIMARY KEY (`selection_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_selections`
--

LOCK TABLES `exam_selections` WRITE;
/*!40000 ALTER TABLE `exam_selections` DISABLE KEYS */;
INSERT INTO `exam_selections` VALUES (1,'15','SEM1','2025-06-08','Exam Duty','2025-05-31 16:14:34'),(2,'15','SEM1','2025-06-09','Reliever Duty','2025-05-31 16:14:34'),(3,'15','SEM1','2025-06-10','Exam Duty','2025-05-31 16:14:34'),(4,'15','SEM1','2025-06-08','Exam Duty','2025-06-01 08:37:56'),(5,'15','SEM1','2025-06-09','Exam Duty','2025-06-01 08:37:56'),(6,'15','SEM1','2025-06-10','Reliever Duty','2025-06-01 08:37:57'),(7,'15','SEM2','2025-06-08','Exam Duty','2025-06-02 05:26:08'),(8,'15','SEM2','2025-06-09','Reliever Duty','2025-06-02 05:26:08'),(9,'15','SEM2','2025-06-10','Exam Duty','2025-06-02 05:26:08'),(10,'15','SEM3','2025-06-29','Exam Duty','2025-06-02 05:28:34'),(11,'15','SEM3','2025-06-30','Exam Duty','2025-06-02 05:28:34'),(12,'15','SEM3','2025-07-01','Reliever Duty','2025-06-02 05:28:35');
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
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exams`
--

LOCK TABLES `exams` WRITE;
/*!40000 ALTER TABLE `exams` DISABLE KEYS */;
INSERT INTO `exams` VALUES (11,'SEM1','1 Sem MCA','2025-05-31 04:17:02'),(12,'SEM2','Semister 2','2025-06-02 04:58:08'),(13,'SEM3','SEM3','2025-06-02 05:17:32');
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
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (14,'admin','admin@gmail.com','$2b$10$oEhcGC3ph.mvUb1xZeuc0uhNtDBjvdExlW.Am8c8aAyEAUkS/wwdS','admin','2025-05-31 03:47:41','9800324244',NULL,'mca',0),(15,'faculty','faculty@gmail.com','$2b$10$/tLTsRYcdQV39pKHktNiNuXDi2E6mHtSqAwgMhghOG/VPj9Me..V2','faculty','2025-05-31 03:48:39','6578909878',NULL,'mca',0);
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

-- Dump completed on 2025-06-02 13:28:06
