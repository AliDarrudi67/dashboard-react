-- phpMyAdmin SQL Dump
-- version 5.1.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 24, 2026 at 09:09 PM
-- Server version: 10.4.21-MariaDB
-- PHP Version: 7.4.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dashboard_react`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8_bin DEFAULT NULL,
  `username` varchar(30) COLLATE utf8_bin DEFAULT NULL,
  `password` varchar(100) COLLATE utf8_bin DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin;

--
-- Dumping data for table `admin`
--

INSERT INTO `admin` (`id`, `name`, `username`, `password`) VALUES
(1, 'مدیر سیستم', 'admin', '$2y$10$DUMTsaiYnpGzOS9klBWxWOBmmW8MeVR3SNTE1ldEto9INWxlgCeSm');

-- --------------------------------------------------------

--
-- Table structure for table `admin_tokens`
--

CREATE TABLE `admin_tokens` (
  `id` int(11) NOT NULL,
  `admin_id` int(11) NOT NULL,
  `token_hash` char(64) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `admin_tokens`
--

INSERT INTO `admin_tokens` (`id`, `admin_id`, `token_hash`, `expires_at`, `created_at`) VALUES
(1, 1, '6aea41427491e11d2efad6ace12ecff17ce12a15ac7646e9d85aed187ed29ea1', '2027-12-24 23:08:18', '2026-12-24 19:38:18'),
(2, 1, '266210888257c6472b386c9481ec02d69480cc6cfb8c8fd4d75fdfd00eec5d27', '2027-12-24 23:09:01', '2026-12-24 19:39:01'),
(3, 1, '0d4c566d2120422249c910e9ab41b97e66077f3b8cfb9d13abffe02fa71b4302', '2027-12-24 23:13:33', '2026-12-24 19:43:33'),
(4, 1, '00fe3e27d847e3569ab0fe5393d21f32b9d51f404d442498d3258d393d75d409', '2027-12-24 23:13:47', '2026-12-24 19:43:47'),
(5, 1, '6fb2b963df37ffd04446c91068ed6d93b5ffae40ab3d96f1be8255f8d2949b32', '2027-12-24 23:14:19', '2026-12-24 19:44:19'),
(6, 1, 'f8623c350bd89b6b70d9dff58845604edb2f6c6cb3ac3eddc3c2482dfe12d05f', '2027-12-24 23:14:42', '2026-12-24 19:44:42'),
(7, 1, '0abb16f858b55b4958f02890bf033900bfd91fbf240b95624ab3c9eec3a8441c', '2027-12-24 23:37:32', '2026-12-24 20:07:32'),
(8, 1, '08962f0168410ec2353c8583dd0f85c7e25daed4a79c82547c183e0c2f054d21', '2027-12-24 23:39:08', '2026-12-24 20:09:08');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `admin_tokens`
--
ALTER TABLE `admin_tokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_token_hash` (`token_hash`),
  ADD KEY `fk_admin_tokens_admin` (`admin_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `admin_tokens`
--
ALTER TABLE `admin_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `admin_tokens`
--
ALTER TABLE `admin_tokens`
  ADD CONSTRAINT `fk_admin_tokens_admin` FOREIGN KEY (`admin_id`) REFERENCES `admin` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
