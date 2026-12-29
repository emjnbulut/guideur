// Photographs of real devices, each with its source and licence, and the parts of the 3D models they belong to.
window.CIHAZLAR = [
 {
  "g": "Araç",
  "items": [
   {
    "f": "fsev",
    "ad": "Bir Formula Student elektrikli aracı",
    "ne": "Formula Electric Belgium takımının Umicore Nova aracı, bir FS yarışmasında. 3B modellerdeki parçalar böyle bir aracın içindedir.",
    "kaynak": "Breakboon, Wikimedia Commons, CC BY-SA 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:Formula_Electric_Belgium_-_Umicore_Nova.jpg"
   }
  ]
 },
 {
  "g": "ECU ve motor kontrolcüsü",
  "items": [
   {
    "f": "ecu",
    "ad": "ECU (elektronik kontrol ünitesi)",
    "ne": "Bir otomobil ECU'su: metal kutu, içinde mikrodenetleyicili kart, önde çok pinli konnektör. FS'deki VCU da LVS tarafında çalışan benzer bir kutudur.",
    "kaynak": "Ildar Sagdejev (Specious), Wikimedia Commons, CC BY-SA 3.0",
    "url": "https://commons.wikimedia.org/wiki/File:2008-04-17_ECU.jpg"
   },
   {
    "f": "igbt",
    "ad": "IGBT güç modülü",
    "ne": "Inverter'in içindeki güç anahtarları. Kontrolcünün PWM sinyaliyle saniyede binlerce kez açılıp kapanırlar. Bu örnek 3300 V / 1200 A'lik büyük bir modül; FS'dekiler daha küçüktür.",
    "kaynak": "ArséniureDeGallium, Wikimedia Commons, CC BY-SA 3.0",
    "url": "https://commons.wikimedia.org/wiki/File:IGBT_3300V_1200A_Mitsubishi.jpg"
   },
   {
    "f": "pmsm",
    "ad": "Sabit mıknatıslı senkron motor (PMSM)",
    "ne": "Mitsubishi i-MiEV elektrikli otomobilinin motoru. Turuncu kablo yüksek gerilim (TS) kablosudur; motor kontrolcüsünden gelir.",
    "kaynak": "OSX, Wikimedia Commons, Public domain",
    "url": "https://commons.wikimedia.org/wiki/File:Mitsubishi_i-MiEV_high-efficiency_permanent_magnet_synchronous_motor_(2010-10-16)_03.jpg"
   }
  ]
 },
 {
  "g": "Mikrodenetleyici kartları",
  "items": [
   {
    "f": "nucleo",
    "ad": "STM32 Nucleo geliştirme kartı",
    "ne": "ARM Cortex-M mikrodenetleyicili bir geliştirme kartı. FreeRTOS gibi RTOS'lar bu tür mikrodenetleyicilerde çalışır.",
    "kaynak": "Ordercrazy, Wikimedia Commons, CC0",
    "url": "https://commons.wikimedia.org/wiki/File:Embedded_World_2016,_STM_Nucleo_401.jpg"
   },
   {
    "f": "esp32",
    "ad": "ESP32 modülü (ESP-WROOM-32)",
    "ne": "Wi-Fi ve Bluetooth'lu mikrodenetleyici. Yazılım çatısı ESP-IDF, FreeRTOS üzerinde çalışır [17]; Wi-Fi ve Bluetooth ile kablosuz veri de gönderebilir [18].",
    "kaynak": "Brian Krent, Wikimedia Commons, CC BY-SA 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:Espressif_ESP-WROOM-32_Wi-Fi_%26_Bluetooth_Module.jpg"
   }
  ]
 },
 {
  "g": "TSAL, SDC ve güvenlik",
  "items": [
   {
    "f": "estop",
    "ad": "Acil durdurma butonu",
    "ne": "Kırmızı mantar başlı, basınca kilitlenen buton. FS aracında üç tane var: iki yanda ve kokpitte. Basılınca SDC açılır (T 11.4).",
    "kaynak": "Stahlkocher, Wikimedia Commons, CC BY-SA 3.0",
    "url": "https://commons.wikimedia.org/wiki/File:Not-Aus_Bet%C3%A4tiger.jpg"
   },
   {
    "f": "isol",
    "ad": "Döner ana şalter (batarya ayırıcı)",
    "ne": "Katalog görseli: döner tip ana şalter ve akım grafiği. FS'deki LVMS ve TSMS de çıkarılabilir kırmızı kollu döner şalterlerdir (T 11.2.1) ve aracın sağ tarafındadır (T 11.2.2).",
    "kaynak": "Alfaomega, Wikimedia Commons, CC BY-SA 3.0 de",
    "url": "https://commons.wikimedia.org/wiki/File:150A_batterietrennschalter.JPG"
   },
   {
    "f": "contactor",
    "ad": "Kontaktör (kesit)",
    "ne": "Bobinine akım verilince kapanan güç anahtarı. Bu örnek endüstriyel bir AC kontaktör. FS'deki AIR'ler aynı işi TS'nin DC hattında yapar: SDC'den beslenir, SDC açılınca bırakır.",
    "kaynak": "im_tau, Wikimedia Commons, CC BY 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:Magnetic_contactor.png"
   },
   {
    "f": "imd",
    "ad": "IMD (yalıtım izleme cihazı)",
    "ne": "TS ile şasi arasındaki yalıtım direncini sürekli ölçer [16]; belirlenen eşiğin altına düşerse veya cihaz arızalanırsa SDC'yi açar. Elektrik muayenesinde test edilir (IN 4.1.2).",
    "kaynak": "Mattesák, Wikimedia Commons, CC BY-SA 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:IMD_hakel.jpg"
   },
   {
    "f": "inertia",
    "ad": "Atalet anahtarı (inertia switch)",
    "ne": "Çarpışmadaki sarsıntıyla açılır, kırmızı düğmeyle elle resetlenir. FS'de SDC zincirinin parçasıdır ve elle resetlenene kadar açık kalmalıdır (T 11.5.1).",
    "kaynak": "Leonard G. (İngilizce Wikipedia), Wikimedia Commons, CC SA 1.0",
    "url": "https://commons.wikimedia.org/wiki/File:InertialSwitch.jpg"
   },
   {
    "f": "cells",
    "ad": "Li-ion hücreler (18650 ve 21700)",
    "ne": "Çekiş aküsü bu tür yüzlerce hücreden oluşabilir; hücreler TSAC denen akü kutusunun içindedir. AMS bütün hücrelerin gerilimini ve kritik hücrelerin sıcaklığını izler (EV 5.8.3).",
    "kaynak": "Sevenethics, Wikimedia Commons, CC0",
    "url": "https://commons.wikimedia.org/wiki/File:18650_and_21700_lithium_ion_battery_cell.jpg"
   }
  ]
 },
 {
  "g": "Veri kaydedici ve sensörler",
  "items": [
   {
    "f": "shunt",
    "ad": "Şönt direnci",
    "ne": "Akım ölçmenin en basit yolu: değeri bilinen çok küçük bir dirençte düşen gerilimi ölçmek. IVT-S de bu prensiple çalışır.",
    "kaynak": "Redecke, Wikimedia Commons, Public domain",
    "url": "https://commons.wikimedia.org/wiki/File:Shuntresistor50A.jpg"
   },
   {
    "f": "logger",
    "ad": "Data logger",
    "ne": "Sensör verisini zaman damgasıyla belleğe yazan kutu. Bu genel amaçlı bir örnek; yarış logger'ları CAN ve analog girişleri aynı anda kaydeder.",
    "kaynak": "Avisaro AG, Wikimedia Commons, CC BY 3.0",
    "url": "https://commons.wikimedia.org/wiki/File:Datalogger.jpg"
   },
   {
    "f": "tps",
    "ad": "Konum sensörü (kelebek gaz sensörü, içi açık)",
    "ne": "Döner potansiyometre: sürgü direnç izinin üstünde döner, çıkış gerilimi açıyla değişir. Gaz pedalı konum sensörü (APPS) de böyle çalışabilir. FS'de en az iki ayrı APPS şart (T 11.8.5).",
    "kaynak": "The RedBurn, Wikimedia Commons, CC BY-SA 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:Throttle_position_sensor_-_1.jpg"
   },
   {
    "f": "press",
    "ad": "Basınç sensörü",
    "ne": "Basıncı elektrik sinyaline çevirir. FS'de fren hattına takılır; BSPD sert frenlemeyi algılamak için fren basınç sensörü kullanmak zorundadır (T 11.6.5).",
    "kaynak": "Hannes Grobe, Wikimedia Commons, CC BY-SA 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:Pressure-transducer_hg.jpg"
   },
   {
    "f": "wss",
    "ad": "Tekerlek hız sensörü",
    "ne": "Dönen dişli bir halkanın dişlerini sayarak hız ölçer. Bu örnek bir tren sensörü; otomobil ve FS araçlarındakiler çok daha küçüktür ama prensip aynıdır.",
    "kaynak": "Bigbug21, Wikimedia Commons, CC BY-SA 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:202309_Wheel_Speed_Sensor.jpg"
   },
   {
    "f": "imu",
    "ad": "IMU (ataletsel ölçüm birimi)",
    "ne": "İvmeölçer, jiroskop ve manyetometre bir arada. Araçta boyuna ve yanal ivmeyi, dönüş hızını kaydetmek için kullanılır. Bu örnek bir hareket yakalama sensörü.",
    "kaynak": "Wikimocap, Wikimedia Commons, CC BY-SA 4.0",
    "url": "https://commons.wikimedia.org/wiki/File:A_Noitom_IMU_sensor.jpg"
   }
  ]
 },
 {
  "g": "Kablosuz iletişim",
  "items": [
   {
    "f": "xbee",
    "ad": "XBee-PRO 900 modülü",
    "ne": "900 MHz bandında çalışan radyo modülü, antenli.",
    "kaynak": "SparkFun Electronics, Wikimedia Commons, CC BY 2.0",
    "url": "https://commons.wikimedia.org/wiki/File:XBee_Pro_900_XSC_RPSMA.jpg"
   },
   {
    "f": "lora",
    "ad": "LoRa modülü",
    "ne": "Antenli, SPI ile bağlanan LoRa modülü. Çok uzun menzil, çok düşük veri hızı [19].",
    "kaynak": "Cnd (İngilizce Wikipedia), Wikimedia Commons, CC0",
    "url": "https://commons.wikimedia.org/wiki/File:LoRa_Module_with_antenna_and_SPI_wires_attached.jpg"
   },
   {
    "f": "lte",
    "ad": "LTE modem (mini PCIe kartı)",
    "ne": "Hücresel şebeke üzerinden veri. Menzil şebeke kapsamına bağlı, SIM kart ve hat ücreti gerekir [20].",
    "kaynak": "Dipl-Ingo, Wikimedia Commons, CC BY-SA 3.0",
    "url": "https://commons.wikimedia.org/wiki/File:LTE-Modem_full-size_Sierra_MC7304.jpg"
   }
  ]
 },
 {
  "g": "Analiz yazılımları",
  "items": [
   {
    "f": "asammdf",
    "ad": "asammdf grafik arayüzü",
    "ne": "Ücretsiz, açık kaynak MDF görüntüleyici: solda kanal ağacı, sağda grafikler [21].",
    "kaynak": "D. Hrisca, asammdf, LGPL 3.0 [21]",
    "url": "https://github.com/danielhrisca/asammdf"
   }
  ]
 }
];
window.CIHAZYER = {"vcu": ["ecu", "nucleo", "esp32", "imu"], "inverter": ["igbt"], "motor": ["pmsm"], "tmotor": ["pmsm"], "kesici": ["estop", "isol", "inertia"], "role": ["contactor", "imd", "shunt"], "batarya": ["cells", "imd"], "bolme": ["cells"], "pedal": ["tps", "press"], "fren": ["press", "wss"], "anten": ["xbee", "lora", "lte", "logger"]};
