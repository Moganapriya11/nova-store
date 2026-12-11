-- NOVA STORE E-Commerce Database Schema & Seed Data
CREATE DATABASE IF NOT EXISTS nova_store;
USE nova_store;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products Table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  category VARCHAR(80) NOT NULL,
  brand VARCHAR(80) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2) DEFAULT NULL,
  rating DECIMAL(2, 1) DEFAULT 4.5,
  reviews_count INT DEFAULT 0,
  image_url VARCHAR(500) NOT NULL,
  description TEXT,
  specs JSON,
  colors JSON,
  storages JSON,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Cart Items Table
CREATE TABLE IF NOT EXISTS cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  selected_color VARCHAR(50) DEFAULT 'Default',
  selected_storage VARCHAR(50) DEFAULT 'Standard',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- 4. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  discount_amount DECIMAL(10, 2) DEFAULT 0.00,
  coupon_code VARCHAR(50) DEFAULT NULL,
  status VARCHAR(50) DEFAULT 'Confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 5. Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price_at_purchase DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Seed Products (36 Products: 6 per category across Mobiles, Laptops, Audio, Wearables, Accessories, Home Tech)
INSERT INTO products (name, category, brand, price, original_price, rating, reviews_count, image_url, description, specs, colors, storages, is_featured) VALUES
-- Mobiles (6)
('iPhone 15', 'Mobiles', 'Apple', 79900.00, 89900.00, 4.8, 1245, 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&q=80&fm=webp', 'The iPhone 15 brings a stunning design, powerful A16 Bionic chip and an advanced 48 MP camera system.', '["6.1-inch Super Retina XDR display", "A16 Bionic chip", "48 MP dual camera system", "All-day battery life"]', '["Blue", "Black", "Pink", "Silver"]', '["128 GB", "256 GB", "512 GB"]', TRUE),
('Samsung Galaxy S24', 'Mobiles', 'Samsung', 74999.00, 79999.00, 4.7, 932, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fm=webp', 'Flagship Galaxy AI smartphone with brilliant AMOLED 2X display and pro-grade camera.', '["6.2-inch Dynamic AMOLED 2X", "Snapdragon 8 Gen 3", "50 MP Triple Camera", "4000 mAh battery"]', '["Onyx Black", "Cobalt Violet", "Amber Yellow"]', '["128 GB", "256 GB"]', FALSE),
('OnePlus 12', 'Mobiles', 'OnePlus', 64999.00, 69999.00, 4.6, 821, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80&fm=webp', 'Smooth beyond belief with Hasselblad camera system and 100W SUPERVOOC charging.', '["6.82-inch 2K 120Hz ProXDR", "Snapdragon 8 Gen 3", "5400 mAh + 100W charging"]', '["Flowy Emerald", "Silky Black"]', '["256 GB", "512 GB"]', FALSE),
('Xiaomi 14', 'Mobiles', 'Xiaomi', 49999.00, 54999.00, 4.5, 610, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fm=webp', 'Co-engineered with Leica for flagship photography in a compact form factor.', '["6.36-inch LTPO OLED", "Leica Summilux lens", "90W HyperCharge"]', '["Jade Green", "Black", "White"]', '["256 GB", "512 GB"]', FALSE),
('Realme GT 6', 'Mobiles', 'Realme', 39999.00, 44999.00, 4.4, 497, 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&q=80&fm=webp', 'AI Flagship Killer with ultra-bright 6000nit display and 120W fast charge.', '["6.78-inch 120Hz AMOLED", "Snapdragon 8s Gen 3", "5500 mAh battery"]', '["Fluid Silver", "Razor Green"]', '["256 GB"]', FALSE),
('Nothing Phone (2)', 'Mobiles', 'Nothing', 44999.00, 49999.00, 4.5, 588, 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&q=80&fm=webp', 'Iconic Glyph Interface with clean Nothing OS and dual 50 MP cameras.', '["6.7-inch LTPO OLED", "Snapdragon 8+ Gen 1", "Glyph Interface"]', '["Dark Grey", "White"]', '["128 GB", "256 GB"]', FALSE),

-- Laptops (6)
('MacBook Air M2', 'Laptops', 'Apple', 99900.00, 114900.00, 4.7, 856, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fm=webp', 'Strikingly thin design powered by the next-generation Apple M2 chip.', '["13.6-inch Liquid Retina display", "Apple M2 8-core CPU", "Up to 18 hours battery", "MagSafe 3 charging"]', '["Midnight", "Starlight", "Space Grey"]', '["256 GB", "512 GB"]', TRUE),
('Dell XPS 13', 'Laptops', 'Dell', 109990.00, 124990.00, 4.6, 640, 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80&fm=webp', 'Precision-crafted InfinityEdge ultrabook with Intel Core Ultra processor and CNC aluminum chassis.', '["13.4-inch FHD+ InfinityEdge", "Intel Core Ultra 7", "16 GB LPDDR5x RAM", "Wi-Fi 7"]', '["Silver", "Dark Grey"]', '["512 GB", "1 TB"]', FALSE),
('HP Spectre x360', 'Laptops', 'HP', 114900.00, 129900.00, 4.6, 512, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fm=webp', 'Versatile 2-in-1 OLED convertible laptop built for creators and professionals.', '["14-inch 2.8K OLED Touch", "Intel Core Ultra 7", "360-degree hinge", "Stylus included"]', '["Midnight", "Black"]', '["512 GB", "1 TB"]', FALSE),
('Lenovo ThinkPad X1 Carbon', 'Laptops', 'Lenovo', 119990.00, 134990.00, 4.8, 720, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80&fm=webp', 'Featherlight carbon-fiber business powerhouse with legendary keyboard and enterprise security.', '["14-inch WUXGA IPS Anti-Glare", "16 GB RAM", "Carbon fiber weave chassis", "Rapid Charge"]', '["Black"]', '["512 GB", "1 TB"]', FALSE),
('ASUS Zenbook 14 OLED', 'Laptops', 'ASUS', 84990.00, 95990.00, 4.5, 485, 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80&fm=webp', 'Sleek all-metal ultraportable featuring a vivid 120Hz Lumina OLED display.', '["14-inch 120Hz OLED", "16 GB RAM", "75Wh long-life battery", "1.2 kg ultra-light"]', '["Blue", "Silver"]', '["512 GB"]', FALSE),
('Samsung Galaxy Book4', 'Laptops', 'Samsung', 74990.00, 84990.00, 4.5, 390, 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&q=80&fm=webp', 'Slim aluminum laptop seamlessly integrated with Galaxy ecosystem and Intel Core 7.', '["15.6-inch Full HD Anti-Glare", "Intel Core 7", "Dual SSD slots", "Dolby Atmos speakers"]', '["Silver", "Space Grey"]', '["512 GB"]', FALSE),

-- Audio (6)
('Sony WH-1000XM5', 'Audio', 'Sony', 26990.00, 34990.00, 4.6, 2100, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fm=webp', 'Industry-leading noise cancellation with 8 microphones and 30-hour battery life.', '["30-hour battery life", "Multi-point connection", "Active Noise Cancellation", "USB-C fast charge"]', '["Black", "Silver"]', '["Standard"]', TRUE),
('Apple AirPods Pro 2', 'Audio', 'Apple', 24900.00, 26900.00, 4.8, 1850, 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&q=80&fm=webp', 'Rich spatial audio with H2 chip, Adaptive Transparency, and MagSafe USB-C charging case.', '["Apple H2 chip", "2x Active Noise Cancellation", "Personalized Spatial Audio", "IP54 Sweat Resistant"]', '["White"]', '["Standard"]', FALSE),
('Bose QuietComfort Ultra', 'Audio', 'Bose', 29900.00, 35900.00, 4.7, 940, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&q=80&fm=webp', 'World-class quiet and Immersive Audio with CustomTune sound calibration.', '["Bose Immersive Audio", "24-hour battery", "Plush ear cushions", "Bluetooth 5.3"]', '["Black", "White"]', '["Standard"]', FALSE),
('JBL Flip 6 Bluetooth Speaker', 'Audio', 'JBL', 9999.00, 13999.00, 4.6, 1420, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80&fm=webp', 'Bold JBL Original Pro Sound with waterproof and dustproof IP67 portable design.', '["2-way speaker system", "12 hours playtime", "IP67 Waterproof", "PartyBoost"]', '["Black", "Blue", "Pink"]', '["Standard"]', FALSE),
('Sennheiser Momentum 4', 'Audio', 'Sennheiser', 24990.00, 34990.00, 4.7, 680, 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&q=80&fm=webp', 'Audiophile-inspired wireless headphones offering an extraordinary 60-hour battery life.', '["60-hour battery life", "42mm transducer", "Adaptive ANC", "Smart Pause"]', '["Black", "White"]', '["Standard"]', FALSE),
('OnePlus Buds Pro 2', 'Audio', 'OnePlus', 9999.00, 13999.00, 4.5, 815, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80&fm=webp', 'MelodyBoost dual drivers co-created with Dynaudio for crisp highs and deep bass.', '["48dB Smart ANC", "39-hour total playback", "Dual connection", "Wireless charging"]', '["Flowy Emerald", "Black"]', '["Standard"]', FALSE),

-- Wearables (6)
('Smart Watch Pro', 'Wearables', 'Apple', 4999.00, 6999.00, 4.5, 943, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fm=webp', 'AMOLED fitness & health smartwatch with Bluetooth calling and 7-day battery.', '["1.78-inch AMOLED Display", "SpO2 & Heart Rate", "Bluetooth Calling", "IP68 Water Resistant"]', '["Midnight", "Silver", "Rose Gold"]', '["Standard"]', TRUE),
('Apple Watch Series 9', 'Wearables', 'Apple', 41900.00, 44900.00, 4.8, 1320, 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500&q=80&fm=webp', 'Powered by S9 SiP with Double Tap gesture, brighter Always-On Retina display, and health sensors.', '["45mm Always-On Retina", "S9 SiP chip", "Blood Oxygen & ECG", "50m Water Resistant"]', '["Midnight", "Starlight", "Pink"]', '["41mm", "45mm"]', FALSE),
('Samsung Galaxy Watch 6', 'Wearables', 'Samsung', 24999.00, 33999.00, 4.6, 780, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80&fm=webp', 'Advanced sleep coaching, Sapphire Crystal glass, and body composition analysis.', '["Super AMOLED Sapphire", "BioActive Sensor", "Wear OS by Google", "Fast Wireless Charging"]', '["Black", "Silver"]', '["40mm", "44mm"]', FALSE),
('OnePlus Watch 2', 'Wearables', 'OnePlus', 22999.00, 27999.00, 4.6, 540, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fm=webp', 'Dual-engine architecture delivering up to 100 hours of battery life with Wear OS 4.', '["1.43-inch AMOLED", "100-hour Smart Mode battery", "Stainless steel case", "Dual-frequency GPS"]', '["Black", "Silver"]', '["Standard"]', FALSE),
('Xiaomi Smart Band 8', 'Wearables', 'Xiaomi', 3999.00, 4999.00, 4.4, 1180, 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80&fm=webp', 'Sleek 60Hz AMOLED fitness tracker with 150+ workout modes and 16-day battery.', '["1.62-inch 60Hz AMOLED", "16-day battery life", "150+ sports modes", "5ATM Water Resistant"]', '["Black", "Rose Gold"]', '["Standard"]', FALSE),
('Amazfit GTR 4', 'Wearables', 'Amazfit', 14999.00, 18999.00, 4.5, 625, 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80&fm=webp', 'Classic round smartwatch with dual-band circular-polarized GPS and 14-day battery.', '["1.43-inch HD AMOLED", "14-day battery life", "Dual-band GPS", "Bluetooth phone calls"]', '["Black", "Space Grey"]', '["Standard"]', FALSE),

-- Accessories (6)
('USB-C Multiport Hub', 'Accessories', 'Anker', 2499.00, 3499.00, 4.4, 320, 'https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=500&q=80&fm=webp', '7-in-1 USB-C hub with 4K HDMI, 100W Power Delivery, and SD card reader.', '["4K@60Hz HDMI", "100W PD Pass-through", "2x USB 3.0", "SD/microSD reader"]', '["Space Grey"]', '["Standard"]', FALSE),
('Anker 100W GaN Charger', 'Accessories', 'Anker', 4499.00, 5999.00, 4.7, 890, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80&fm=webp', 'Compact 3-port GaN II fast wall charger for laptops, tablets, and smartphones.', '["100W Max Output", "2x USB-C + 1x USB-A", "ActiveShield 2.0", "Foldable plug"]', '["Black", "White"]', '["Standard"]', FALSE),
('Logitech MX Master 3S', 'Accessories', 'Logitech', 8995.00, 10995.00, 4.8, 1540, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80&fm=webp', 'Iconic ergonomic wireless mouse with 8K DPI sensor and MagSpeed electromagnetic wheel.', '["8000 DPI Darkfield sensor", "Quiet Click switches", "USB-C quick charge", "3-device pairing"]', '["Dark Grey", "White"]', '["Standard"]', FALSE),
('Samsung T7 1TB Portable SSD', 'Accessories', 'Samsung', 8499.00, 11499.00, 4.8, 1210, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&q=80&fm=webp', 'Pocket-sized rugged external SSD with blazing USB 3.2 Gen 2 read speeds up to 1,050 MB/s.', '["1,050 MB/s Read Speed", "USB 3.2 Gen 2", "Shock resistant up to 2m", "AES 256-bit encryption"]', '["Blue", "Dark Grey"]', '["1 TB", "2 TB"]', FALSE),
('Keychron K2 Mechanical Keyboard', 'Accessories', 'Keychron', 7999.00, 9499.00, 4.7, 740, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80&fm=webp', 'Compact 75% wireless mechanical keyboard with Mac & Windows keycaps and RGB backlight.', '["Hot-swappable switches", "Bluetooth 5.1 & Wired", "4000 mAh battery", "Mac & Windows layout"]', '["Black", "Space Grey"]', '["Standard"]', FALSE),
('Belkin MagSafe 3-in-1 Stand', 'Accessories', 'Belkin', 11999.00, 14999.00, 4.6, 460, 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=500&q=80&fm=webp', 'Official MagSafe 15W fast wireless charging stand for iPhone, Apple Watch, and AirPods.', '["15W MagSafe Fast Charge", "Charges 3 devices at once", "Weighted chrome base", "LED indicator"]', '["Black", "White"]', '["Standard"]', FALSE),

-- Home Tech (6)
('Echo Smart Speaker', 'Home Tech', 'Amazon', 4499.00, 5499.00, 4.5, 1120, 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&q=80&fm=webp', 'Crisp vocals and balanced bass with built-in voice assistant for smart home control.', '["360-degree audio", "Wi-Fi & Bluetooth", "Smart home hub", "Mic off button"]', '["Charcoal", "Glacier White"]', '["Standard"]', FALSE),
('Google Nest Hub 2nd Gen', 'Home Tech', 'Google', 6999.00, 8999.00, 4.6, 870, 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500&q=80&fm=webp', '7-inch smart display with Google Assistant, Sleep Sensing, and media streaming.', '["7-inch Touchscreen", "Hands-free Google Assistant", "Sleep Sensing", "Quick Gestures"]', '["Charcoal", "White"]', '["Standard"]', FALSE),
('Philips Hue Smart Starter Kit', 'Home Tech', 'Philips', 9499.00, 11999.00, 4.7, 530, 'https://images.unsplash.com/photo-1558002038-1055907df827?w=500&q=80&fm=webp', '16 million colors smart LED ambiance bulbs with Hue Bridge and voice control.', '["16 Million Colors", "Hue Bridge included", "Alexa & Google Home ready", "App scheduling"]', '["White"]', '["3-Bulb Kit"]', FALSE),
('Apple TV 4K', 'Home Tech', 'Apple', 14900.00, 16900.00, 4.8, 690, 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&q=80&fm=webp', '4K Dolby Vision and HDR10+ cinema experience powered by A15 Bionic chip.', '["4K Dolby Vision & HDR10+", "A15 Bionic chip", "Dolby Atmos support", "Siri Remote USB-C"]', '["Black"]', '["64 GB", "128 GB"]', FALSE),
('TP-Link Tapo Smart Camera', 'Home Tech', 'TP-Link', 2499.00, 3499.00, 4.5, 1640, 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=500&q=80&fm=webp', '2K QHD pan/tilt indoor security camera with night vision and two-way audio.', '["2K QHD 360-degree view", "Motion detection alerts", "Night vision up to 30ft", "microSD up to 512GB"]', '["White"]', '["Standard"]', FALSE),
('Mi Smart Air Purifier 4', 'Home Tech', 'Xiaomi', 12999.00, 15999.00, 4.6, 910, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=80&fm=webp', 'True HEPA filter air purifier eliminating 99.97% of allergens, dust, and odors.', '["True HEPA 360 filter", "OLED Touch Display", "App & Voice Control", "Whisper-quiet Night Mode"]', '["White"]', '["Standard"]', FALSE);
