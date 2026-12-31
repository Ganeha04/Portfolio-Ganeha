// assets.js
const ASSETS = {
  pfp: "assets/ganeha.jpg",

  inventory: [
    { title: "Tang Nano 20K FPGA", meta: "Gowin · Dev Board", img: "assets/inventory/tang_nano_20k.jpg" },
    { title: "Raspberry Pi 4 (8GB)", meta: "ARM Cortex-A72 · SBC", img: "assets/inventory/8gb_raspi.jpg" },
    { title: "Wemos D1 Mini", meta: "ESP8266 · Wi-Fi", img: "assets/inventory/wemos.jpg" },
    { title: "ESP32", meta: "Dual-Core · Wi-Fi / BLE", img: "assets/inventory/esp32.jpg" },
    { title: "ESP8266", meta: "Wi-Fi SoC · IoT", img: "assets/inventory/esp8266.jpg" },
    { title: "Teensy 4.0", meta: "i.MX RT1062 · Cortex-M7", img: "assets/inventory/teensy_4.jpg" },
    { title: "STM32L432KC", meta: "Cortex-M4 · Ultra-Low-Power", img: "assets/inventory/stm32l42.jpg" },
    { title: 'OLED Display 0.96"', meta: "SSD1306 · I2C / SPI", img: "assets/inventory/oled.jpg" },
    { title: "Mecanum Wheels (48mm)", meta: "Omnidirectional · Robotics", img: "assets/inventory/mechnaum.jpg" },
    { title: "BLDC Motors (11kV)", meta: "Brushless · High-RPM", img: "assets/inventory/bldc_11kv.jpg" },
    { title: "Soldering Kit", meta: "Iron · Flux · Wick", img: "assets/inventory/solderingstation.jpg" },
    { title: "360° Servo MG90D", meta: "Metal Gear · Continuous", img: "assets/inventory/360_servo_mg90D.jpg" },
    { title: "Servo SG90", meta: "Micro · 9g Actuator", img: "assets/inventory/360_servo_sg90s.jpg" },
    { title: "PLA 1.75mm Filament", meta: "Blue · 3D Printing", img: "assets/inventory/plafilament.jpg" },
    { title: "LiPo 2200mAh", meta: "High-Discharge Pack", img: "assets/inventory/LIPo_2200mAh.png" },
    { title: "LiPo 360mAh", meta: "Micro · Compact Cell", img: "assets/inventory/LiPo_360mAh.png" },
    { title: "Li-ion Batteries", meta: "Cylindrical · 3.7V Cells", img: "assets/inventory/li_ion.jpg" },
  ],

  cars: {
    hotWheels: [
      { title: "'67 Porsche 911", meta: "Hot Wheels · 1:64", img: "assets/cars/67 Porsche 911.jpg" },
      { title: "1963 Ford Galaxie", meta: "Hot Wheels · 1:64", img: "assets/cars/1963 Ford Galaxie.jpg" },
      { title: "Alfa Romeo", meta: "Hot Wheels · 1:64", img: "assets/cars/Alfa Romeo.jpg" },
      { title: "Batmobile", meta: "Hot Wheels · 1:64", img: "assets/cars/Batmobile.jpg" },
      { title: "Batmobile OG", meta: "Hot Wheels · 1:64", img: "assets/cars/Batmobile OG.jpg" },
      { title: "Cadillac ATS-V", meta: "Hot Wheels · 1:64", img: "assets/cars/Cadillac ATS-V.jpg" },
      { title: "Chevy", meta: "Hot Wheels · 1:64", img: "assets/cars/Chevy.jpg" },
      { title: "Corvette 11", meta: "Hot Wheels · 1:64", img: "assets/cars/Corvette 11.jpg" },
      { title: "Corvette C7", meta: "Hot Wheels · 1:64", img: "assets/cars/Corvette C7.jpg" },
      { title: "Datsun 240Z", meta: "Hot Wheels · 1:64", img: "assets/cars/Datsun 240Z.jpg" },
      { title: "Ferrari 12Cilindri", meta: "Hot Wheels · 1:64", img: "assets/cars/Ferrari 12Cilindri.jpg" },
      { title: "Ferrari 308", meta: "Hot Wheels · 1:64", img: "assets/cars/Ferrari 308.jpg" },
      { title: "Ferrari Dino", meta: "Hot Wheels · 1:64", img: "assets/cars/Ferrari Dino.jpg" },
      { title: "Ford 150", meta: "Hot Wheels · 1:64", img: "assets/cars/Ford 150.jpg" },
      { title: "Ford Classic", meta: "Hot Wheels · 1:64", img: "assets/cars/Ford Classic.jpg" },
      { title: "Ford Vintage", meta: "Hot Wheels · 1:64", img: "assets/cars/Ford Vintage.jpg" },
      { title: "Gas Monkey Garage", meta: "Hot Wheels · 1:64", img: "assets/cars/Gas Monkey Garage.jpg" },
      { title: "High Righder", meta: "Hot Wheels · 1:64", img: "assets/cars/High Righder.jpg" },
      { title: "Hot Wheels 5-Pack", meta: "Hot Wheels · 1:64", img: "assets/cars/Hot Wheels 5-Pack.jpg" },
      { title: "Maserati Tipo", meta: "Hot Wheels · 1:64", img: "assets/cars/Maserati Tipo.jpg" },
      { title: "Mazda RX-7 (New)", meta: "Hot Wheels · 1:64", img: "assets/cars/Mazda RX-7 (New).jpg" },
      { title: "Mazda RX-7", meta: "Hot Wheels · 1:64", img: "assets/cars/Mazda RX-7.jpg" },
      { title: "McLaren 720S", meta: "Hot Wheels · 1:64", img: "assets/cars/McLaren 720S.jpg" },
      { title: "McLaren P1", meta: "Hot Wheels · 1:64", img: "assets/cars/McLaren P1.jpg" },
      { title: "Mercedes Sport", meta: "Hot Wheels · 1:64", img: "assets/cars/Mercedes Sport.jpg" },
      { title: "Mercedes-Benz CLA", meta: "Hot Wheels · 1:64", img: "assets/cars/Mercedes-Benz CLA.jpg" },
      { title: "Mercury Cougar", meta: "Hot Wheels · 1:64", img: "assets/cars/Mercury Cougar.jpg" },
      { title: "Nissan 23", meta: "Hot Wheels · 1:64", img: "assets/cars/Nissan 23.jpg" },
      { title: "Nissan Skyline", meta: "Hot Wheels · 1:64", img: "assets/cars/Nissan Skyline.jpg" },
      { title: "Nissan Z", meta: "Hot Wheels · 1:64", img: "assets/cars/Nissan Z.jpg" },
      { title: "Roger Dodger", meta: "Hot Wheels · 1:64", img: "assets/cars/Rogerdodger.jpg" },
      { title: "Screamliner", meta: "Hot Wheels · 1:64", img: "assets/cars/Screamliner.jpg" },
      { title: "SRT Dodge Viper", meta: "Hot Wheels · 1:64", img: "assets/cars/SRT Dodge Viper.jpg" },
      { title: "Toyota GR Supra", meta: "Hot Wheels · 1:64", img: "assets/cars/Toyota GR Supra.jpg" },
      { title: "Toyota Supra (F&F)", meta: "Hot Wheels · 1:64", img: "assets/cars/Toyota Supra (F&F).jpg" },
    ],

    cca: [
      { title: "Toyota Sprinter Trueno (AE86)", meta: "CCA · 1:64", img: "assets/cars/Toyota Sprinter Trueno (AE86).jpg" },
    ],
  },

  books: {
    currentlyReading: [
      { title: "Blood Music", meta: "Greg Bear · 1985", img: "assets/books/Blood Music.jpg" },
      { title: "Axiomatic", meta: "Greg Egan · 1995", img: "assets/books/Axiomatic.jpg" },
    ],

    done: [
      { title: "No Longer Human", meta: "Osamu Dazai · 1948", img: "assets/books/No Longer Human.jpg" },
      { title: "Dune", meta: "Frank Herbert · 1965", img: "assets/books/Dune.jpg" },
      { title: "Neuromancer", meta: "William Gibson · 1984", img: "assets/books/Neuromancer.jpg" },
      { title: "Red Rising", meta: "Pierce Brown · 2014", img: "assets/books/Red Rising.jpg" },
    ],

    yetToRead: [
      { title: "Hyperion", meta: "Dan Simmons · 1989", img: "assets/books/Hyperion.jpg" },
      { title: "The Drowned World", meta: "J.G. Ballard · 1962", img: "assets/books/The Drowned World.jpg" },
      { title: "Snow Crash", meta: "Neal Stephenson · 1992", img: "assets/books/Snow Crash.jpg" },
    ],
  },
};