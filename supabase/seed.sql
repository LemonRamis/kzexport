-- ============================================
-- Seed: Тестовые данные для разработки
-- ============================================

-- Тестовые автомобили в каталоге
INSERT INTO lots (vin, make, model, year, auction_source, current_bid, engine_volume_l, fuel_type, color, mileage_km, description, images) VALUES
  ('1HGCV1F34LA000001', 'Honda', 'Accord', 2020, 'copart', 15500.00, 2.0, 'Бензин', 'Белый', 45000, 'Honda Accord Sport 2020. Полный пакет опций, камера заднего вида, Apple CarPlay.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=Honda+Accord"}'),
  ('5YJSA1E26MF000002', 'Tesla', 'Model 3', 2021, 'copart', 28000.00, NULL, 'Электро', 'Красный', 32000, 'Tesla Model 3 Long Range AWD. Автопилот, панорамная крыша.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=Tesla+Model+3"}'),
  ('WBAPH5C55BA000003', 'BMW', '528i', 2019, 'iaai', 22000.00, 3.0, 'Бензин', 'Чёрный', 58000, 'BMW 528i xDrive. M-пакет, кожаный салон, навигация.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=BMW+528i"}'),
  ('WA1LAAF77ND000004', 'Audi', 'Q5', 2022, 'copart', 31000.00, 2.0, 'Бензин', 'Серый', 28000, 'Audi Q5 Premium Plus Quattro. Виртуальная приборная панель, Bang & Olufsen.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=Audi+Q5"}'),
  ('1G1YY22G965000005', 'Chevrolet', 'Corvette', 2023, 'copart', 55000.00, 6.2, 'Бензин', 'Жёлтый', 8000, 'Chevrolet Corvette Stingray 3LT. Z51 Performance Package.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=Corvette+C8"}'),
  ('JTDKN3DU5A0000006', 'Toyota', 'Camry', 2021, 'iaai', 18500.00, 2.5, 'Гибрид', 'Синий', 41000, 'Toyota Camry Hybrid XLE. Экономичный гибрид, JBL аудио.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=Toyota+Camry"}'),
  ('3MW5R1J04M8000007', 'BMW', 'X5', 2024, 'copart', 48000.00, 3.0, 'Дизель', 'Белый', 12000, 'BMW X5 xDrive40d. Пневмоподвеска, панорама, Harman Kardon.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=BMW+X5"}'),
  ('WVWZZZ3CZWE000008', 'Volkswagen', 'Tiguan', 2020, 'iaai', 19000.00, 2.0, 'Бензин', 'Серебристый', 52000, 'VW Tiguan SEL R-Line 4Motion. Цифровая панель, LED оптика.', '{"https://placehold.co/800x600/1a1a2e/e94560?text=VW+Tiguan"}');
