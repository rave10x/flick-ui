import type { CatalogItem } from "@/components/blocks/catalog-grid";
import type { HotspotItem } from "@/components/ui/hotspot-image";
import { PHOTOS } from "./photos";

export const SITE = {
  name: "Trace",
  tagline: "Robotics silicon, SBCs & actuator hardware",
  description:
    "Raspberry Pi compute, Arduino controllers, smart bus servos and LiDAR modules stocked for builders and robotics labs.",
  dispatchBadge: "Same-day ESD dispatch",
  email: "orders@tracehardware.io",
  promoCode: "LAB15",
};

export const NAV = [
  { href: "#catalog", label: "Catalog" },
  { href: "#builder", label: "Stack builder" },
  { href: "#inspect", label: "Bench" },
  { href: "#kits", label: "Kits" },
  { href: "#track", label: "Track" },
];

export interface HeroSpecimen {
  id: string;
  productId: string;
  label: string;
  sku: string;
  price: number;
  image: string;
  alt: string;
  spots: HotspotItem[];
}

export const HERO_SPECIMENS: HeroSpecimen[] = [
  {
    id: "pi5-stack",
    productId: "carrier-pi-bundle",
    label: "Pi 5 Carrier",
    sku: "BDL-PI5R",
    price: 138,
    image: PHOTOS.heroCarrier,
    alt: "Raspberry Pi 5 mounted on Trace robotics carrier PCB alongside a 360-degree ToF LiDAR puck",
    spots: [
      {
        id: "gpio",
        label: "40-Pin GPIO Bus",
        meta: "3.3V · SPI / I2C / PWM",
        detail: "Gold-plated pass-through header breaks out dual UART, hardware PWM, and 3.3V logic rails.",
        x: 33,
        y: 31,
      },
      {
        id: "soc",
        label: "BCM2712 Compute Core",
        meta: "2.4 GHz Quad-Core",
        detail: "64-bit ARM Cortex-A76 coupled with a dedicated RP1 southbridge and PCIe 2.0 NVMe lane.",
        x: 49,
        y: 40,
      },
      {
        id: "harness",
        label: "Stepper & Servo JST Bus",
        meta: "24V · 4A peak",
        detail: "Locking JST-XH motor channels with on-board flyback suppression and current sensing.",
        x: 19,
        y: 56,
      },
      {
        id: "lidar",
        label: "360° ToF LiDAR Puck",
        meta: "12 m · 4000 Hz",
        detail: "Brushless optical rangefinder feeding ROS 2 SLAM stacks over a single USB-UART cable.",
        x: 75,
        y: 60,
      },
    ],
  },
  {
    id: "giga-r1",
    productId: "giga-r1",
    label: "Arduino GIGA",
    sku: "ABX00063",
    price: 72,
    image: PHOTOS.arduinoGiga,
    alt: "Arduino GIGA R1 WiFi dual-core microcontroller development board",
    spots: [
      {
        id: "stm32",
        label: "Dual-Core STM32H7",
        meta: "M7 480 MHz + M4 240 MHz",
        detail: "Run MicroPython or ROS serial telemetry on M4 while M7 drives deterministic motor control.",
        x: 51,
        y: 45,
      },
      {
        id: "usbc",
        label: "USB-C + USB-A Host",
        meta: "OTG · HID / Flash",
        detail: "Connect gamepads, USB cameras, or flash high-speed data logs directly to thumb drives.",
        x: 34,
        y: 53,
      },
      {
        id: "headers",
        label: "76-Pin Dual I/O Rail",
        meta: "3.3V · CAN-FD / 12x PWM",
        detail: "Mega-compatible footprint with hardware CAN-FD transceiver pads and 16-bit ADC channels.",
        x: 64,
        y: 28,
      },
    ],
  },
  {
    id: "arm-6dof",
    productId: "arm-6dof",
    label: "6-DOF Arm",
    sku: "KIT-ARM6",
    price: 340,
    image: PHOTOS.roboticArm,
    alt: "6-DOF desktop articulated robotic arm in bead-blasted aluminum holding a brass calibration cylinder",
    spots: [
      {
        id: "shoulder",
        label: "Dual-Bearing Wrist & Elbow",
        meta: "30 kg·cm · 12-bit enc",
        detail: "Backlash-compensated smart serial servos report angle, load, temperature, and supply voltage.",
        x: 57,
        y: 20,
      },
      {
        id: "gripper",
        label: "Parallel CNC Gripper",
        meta: "6061-T6 · 0.5 kg",
        detail: "Self-centering machined jaws with force-feedback stall detection over single-wire bus.",
        x: 26,
        y: 58,
      },
      {
        id: "base",
        label: "Crossed-Roller Slewing Base",
        meta: "360° continuous",
        detail: "Bolt-ready 80 mm optical table pattern with internal slip-ring cable routing.",
        x: 68,
        y: 80,
      },
    ],
  },
];

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  skuSuffix: string;
}

export interface ProductDetail extends CatalogItem {
  summary: string;
  variants: ProductVariant[];
  specsTable: { label: string; value: string }[];
  stockCount: number;
}

export const CATALOG: ProductDetail[] = [
  {
    id: "pi5-8g",
    sku: "RPI5-8G",
    name: "Raspberry Pi 5",
    spec: "Quad Cortex-A76 · Active cooler included",
    price: 84,
    category: "compute",
    protocols: ["PCIe", "SPI", "I2C", "UART"],
    image: PHOTOS.pi5,
    inStock: true,
    stockCount: 42,
    summary: "2.4 GHz 64-bit quad-core compute node bundled with an anodized PWM blower heatsink for sustained vision & SLAM workloads.",
    variants: [
      { id: "4g", label: "4 GB RAM", price: 62, skuSuffix: "4G" },
      { id: "8g", label: "8 GB RAM", price: 84, skuSuffix: "8G" },
      { id: "16g", label: "16 GB RAM", price: 124, skuSuffix: "16G" },
    ],
    specsTable: [
      { label: "Processor", value: "BCM2712 2.4 GHz" },
      { label: "Logic level", value: "3.3 V GPIO" },
      { label: "Expansion", value: "PCIe 2.0 x1 FFC" },
      { label: "Power input", value: "5 V · 5 A USB-C PD" },
    ],
  },
  {
    id: "giga-r1",
    sku: "ABX00063",
    name: "Arduino GIGA R1 WiFi",
    spec: "Dual-core STM32H7 · 76 GPIO · CAN-FD",
    price: 72,
    category: "mcu",
    protocols: ["CAN", "SPI", "I2C", "UART"],
    image: PHOTOS.arduinoGiga,
    inStock: true,
    stockCount: 29,
    summary: "Dual-core Cortex-M7/M4 microcontroller built for deterministic PID motor loops, CAN-FD fieldbuses, and real-time sensor fusion.",
    variants: [
      { id: "std", label: "Board + Headers", price: 72, skuSuffix: "STD" },
      { id: "cam", label: "With OV7675 Cam", price: 96, skuSuffix: "CAM" },
    ],
    specsTable: [
      { label: "Cores", value: "M7 480 MHz + M4" },
      { label: "Logic level", value: "3.3 V tolerant" },
      { label: "Supply input", value: "6 – 24 V VIN" },
      { label: "Connectivity", value: "Wi-Fi 6 / BLE / CAN" },
    ],
  },
  {
    id: "sts3215",
    sku: "ACT-3215",
    name: "STS3215 Smart Bus Servo",
    spec: "30 kg·cm · 12-bit magnetic encoder",
    price: 24,
    category: "actuators",
    protocols: ["UART"],
    image: PHOTOS.smartServo,
    inStock: true,
    stockCount: 185,
    summary: "Daisy-chainable TTL serial bus servo with 360° contactless magnetic encoder, programmable PID, and live torque/temp telemetry.",
    variants: [
      { id: "1x", label: "Single Actuator", price: 24, skuSuffix: "1X" },
      { id: "4x", label: "4-Pack Matched", price: 88, skuSuffix: "4X" },
      { id: "6x", label: "6-Pack Arm Set", price: 128, skuSuffix: "6X" },
    ],
    specsTable: [
      { label: "Stall torque", value: "30 kg·cm @ 12 V" },
      { label: "Feedback", value: "12-bit 4096 steps" },
      { label: "Bus protocol", value: "1 Mbps half-duplex" },
      { label: "Operating rail", value: "6 – 12.6 V DC" },
    ],
  },
  {
    id: "nema17-cl",
    sku: "ACT-NM17",
    name: "NEMA 17 Closed-Loop Stepper",
    spec: "0.55 N·m · 4000 PPR optical encoder",
    price: 38,
    category: "actuators",
    protocols: ["SPI", "STEP"],
    image: PHOTOS.nema17Stepper,
    inStock: true,
    stockCount: 64,
    summary: "Zero-step-loss NEMA 17 stepper fitted with a rear differential optical encoder and locking 4-pin braided JST-XH harness.",
    variants: [
      { id: "42mm", label: "42 mm · 0.45 N·m", price: 38, skuSuffix: "42" },
      { id: "60mm", label: "60 mm · 0.72 N·m", price: 52, skuSuffix: "60" },
    ],
    specsTable: [
      { label: "Step angle", value: "1.8° (200 steps)" },
      { label: "Rated current", value: "1.8 A / phase" },
      { label: "Shaft", value: "5 mm D-cut steel" },
      { label: "Encoder", value: "4000 PPR quadrature" },
    ],
  },
  {
    id: "tof-lidar",
    sku: "SNS-TOF12",
    name: "360° ToF LiDAR + 9-DOF IMU",
    spec: "12 m range · Qwiic BNO085 bundle",
    price: 118,
    category: "sensors",
    protocols: ["UART", "I2C"],
    image: PHOTOS.lidarImu,
    inStock: true,
    stockCount: 19,
    summary: "Outdoor-rated time-of-flight laser scanner paired with a pre-calibrated 9-axis BNO085 IMU breakout for rock-solid SLAM.",
    variants: [
      { id: "12m", label: "12 m Indoor Pack", price: 118, skuSuffix: "12M" },
      { id: "25m", label: "25 m Long Range", price: 164, skuSuffix: "25M" },
    ],
    specsTable: [
      { label: "Sample rate", value: "4000 pts / sec" },
      { label: "Scan frequency", value: "5 – 15 Hz PWM" },
      { label: "IMU interface", value: "Qwiic / STEMMA I2C" },
      { label: "Supply", value: "5 V · 320 mA" },
    ],
  },
  {
    id: "lipo-pdb",
    sku: "PWR-4S52",
    name: "4S 5200mAh LiPo + 5V/12V PDB",
    spec: "14.8 V XT60 · Dual 8 A buck rails",
    price: 64,
    category: "power",
    protocols: ["XT60"],
    image: PHOTOS.lipoPdb,
    inStock: true,
    stockCount: 51,
    summary: "Hard-case 4S robotics battery paired with a synchronous buck power distribution PCB feeding clean 5.1 V (Pi 5) and 12 V (servo) buses.",
    variants: [
      { id: "pack", label: "Battery + PDB", price: 64, skuSuffix: "PDB" },
      { id: "charger", label: "+ USB-C PD Charger", price: 98, skuSuffix: "CHG" },
    ],
    specsTable: [
      { label: "Capacity", value: "5200 mAh (77 Wh)" },
      { label: "Main bus", value: "XT60 · 40 A fuse" },
      { label: "Regulated rails", value: "5.1V 5A + 12V 8A" },
      { label: "Protection", value: "Under-voltage cutoff" },
    ],
  },
  {
    id: "carrier-pcb",
    sku: "PCB-DRV2",
    name: "Dual Stepper Carrier PCB",
    spec: "4-layer 2 oz copper · 8–24 V input",
    price: 46,
    category: "compute",
    protocols: ["SPI", "STEP", "I2C"],
    image: PHOTOS.motorPcb,
    inStock: true,
    stockCount: 73,
    summary: "4-layer high-current motor carrier with four SMD MOSFET stages, 0.01 Ω current shunts, and pluggable JST-XH stepper outputs.",
    variants: [
      { id: "1x", label: "Single Board", price: 46, skuSuffix: "1X" },
      { id: "2x", label: "Bench Twin Pack", price: 84, skuSuffix: "2X" },
    ],
    specsTable: [
      { label: "Copper weight", value: "2 oz inner/outer" },
      { label: "Motor rail", value: "8 – 24 V · 4 A RMS" },
      { label: "Control header", value: "STEP / DIR / EN" },
      { label: "Footprint", value: "65 × 56 mm HAT" },
    ],
  },
  {
    id: "carrier-pi-bundle",
    sku: "BDL-PI5R",
    name: "Pi 5 + Robotics Carrier Kit",
    spec: "Pre-flashed ROS 2 · Brass standoffs",
    price: 138,
    category: "compute",
    protocols: ["PCIe", "UART", "I2C", "SPI"],
    image: PHOTOS.heroCarrier,
    inStock: true,
    stockCount: 24,
    summary: "Turnkey rover brain combining a Raspberry Pi 5 (8 GB), custom carrier PCB, brass hex standoffs, and pre-crimped stepper harnesses.",
    variants: [
      { id: "kit", label: "Board + Carrier", price: 138, skuSuffix: "KIT" },
      { id: "nvme", label: "+ 256GB ROS2 NVMe", price: 186, skuSuffix: "NVME" },
    ],
    specsTable: [
      { label: "Compute", value: "Pi 5 8 GB included" },
      { label: "OS image", value: "Ubuntu 24 + ROS 2" },
      { label: "I/O buses", value: "2× UART, 2× I2C, CAN" },
      { label: "Mounting", value: "M2.5 brass standoffs" },
    ],
  },
  {
    id: "arm-6dof",
    sku: "KIT-ARM6",
    name: "6-DOF Desktop Robotic Arm",
    spec: "CNC 6061 aluminum · USB-C host",
    price: 340,
    category: "actuators",
    protocols: ["UART", "USB"],
    image: PHOTOS.roboticArm,
    inStock: true,
    stockCount: 11,
    summary: "Desktop articulated manipulator machined from bead-blasted 6061 aluminum with six bus servos, parallel gripper, and Python IK SDK.",
    variants: [
      { id: "kit", label: "Complete Arm Kit", price: 340, skuSuffix: "STD" },
      { id: "pi", label: "+ Pi 5 Vision Pack", price: 424, skuSuffix: "VIS" },
    ],
    specsTable: [
      { label: "Reach radius", value: "550 mm" },
      { label: "Max payload", value: "500 g full extension" },
      { label: "Repeatability", value: "±0.4 mm" },
      { label: "Host interface", value: "USB-C / 12V 5A" },
    ],
  },
];

export const STATS = [
  { value: 420, suffix: "+", label: "boards, servos and sensors in stock" },
  { value: 2, suffix: " hr", label: "average bench pick-and-pack time" },
  { value: 100, suffix: "%", label: "lot-tested in static-shield bags" },
  { value: 48, suffix: "", label: "university robotics labs supplied" },
];

export const CATEGORIES = [
  { label: "All hardware", value: "all" },
  { label: "Compute", value: "compute" },
  { label: "Microcontrollers", value: "mcu" },
  { label: "Actuators", value: "actuators" },
  { label: "Sensors", value: "sensors" },
  { label: "Power", value: "power" },
];

export interface StackPart {
  id: string;
  sku: string;
  name: string;
  detail: string;
  price: number;
  watts: number;
  amps: number;
  grams: number;
  logic: string;
  image: string;
}

export const STACK_OPTIONS: Record<"brain" | "driver" | "actuators" | "sensor", StackPart[]> = {
  brain: [
    { id: "pi5-8g", sku: "RPI5-8G", name: "Raspberry Pi 5 (8 GB)", detail: "ROS 2 + Vision + PCIe", price: 84, watts: 12, amps: 2.4, grams: 48, logic: "3.3V", image: PHOTOS.pi5 },
    { id: "giga-r1", sku: "ABX00063", name: "Arduino GIGA R1 WiFi", detail: "Dual STM32H7 · CAN-FD", price: 72, watts: 3, amps: 0.6, grams: 38, logic: "3.3V", image: PHOTOS.arduinoGiga },
  ],
  driver: [
    { id: "carrier-pcb", sku: "PCB-DRV2", name: "Dual Stepper Carrier", detail: "8–24V MOSFET stage", price: 46, watts: 2, amps: 0.2, grams: 44, logic: "3.3V", image: PHOTOS.motorPcb },
    { id: "lipo-pdb", sku: "PWR-4S52", name: "4S LiPo + 5V/12V PDB", detail: "5200mAh + regulated rails", price: 64, watts: 0, amps: 0, grams: 410, logic: "5V/12V", image: PHOTOS.lipoPdb },
  ],
  actuators: [
    { id: "sts-4x", sku: "ACT-3215-4X", name: "4× STS3215 Bus Servos", detail: "30 kg·cm · UART daisy chain", price: 88, watts: 36, amps: 3.0, grams: 220, logic: "TTL", image: PHOTOS.smartServo },
    { id: "nm17-2x", sku: "ACT-NM17-2X", name: "2× NEMA 17 Closed-Loop", detail: "Optical encoder · 0.55 N·m", price: 76, watts: 42, amps: 3.5, grams: 580, logic: "STEP", image: PHOTOS.nema17Stepper },
  ],
  sensor: [
    { id: "tof-lidar", sku: "SNS-TOF12", name: "360° ToF LiDAR + IMU", detail: "12 m SLAM + Qwiic 9-DOF", price: 118, watts: 2, amps: 0.4, grams: 165, logic: "3.3V", image: PHOTOS.lidarImu },
    { id: "none-sensor", sku: "SNS-NONE", name: "No perception pack", detail: "Headless kinematics only", price: 0, watts: 0, amps: 0, grams: 0, logic: "—", image: PHOTOS.heroCarrier },
  ],
};

export interface KitProduct {
  id: string;
  sku: string;
  name: string;
  price: number;
  summary: string;
  image: string;
  specs: string[];
}

export const KITS: KitProduct[] = [
  {
    id: "rover-4wd",
    sku: "KIT-ROV4",
    name: "4WD Mecanum Rover Chassis",
    price: 289,
    summary: "Bead-blasted 6061 aluminum plates, independent coil dampers and an isolated Raspberry Pi 5 bay ready for indoor SLAM.",
    image: PHOTOS.roverChassis,
    specs: ["4× encoder gearmotors", "Carbon top deck", "XT60 4S harness", "STEP & KiCad files"],
  },
  {
    id: "arm-6dof",
    sku: "KIT-ARM6",
    name: "6-DOF Desktop Robotic Arm",
    price: 340,
    summary: "Daisy-chained serial bus servos inside CNC aluminum links with a parallel gripper and Python / ROS 2 kinematics SDK.",
    image: PHOTOS.roboticArm,
    specs: ["550 mm reach", "0.5 kg payload", "Single USB-C host", "1 kHz position loop"],
  },
];

export const GUIDES = [
  {
    title: "Driving 6 bus servos over one Pi 5 UART",
    meta: "Wiring note · 5 min",
    href: "#inspect",
    image: PHOTOS.smartServo,
  },
  {
    title: "Powering motors and logic without brownouts",
    meta: "Schematic · 7 min",
    href: "#inspect",
    image: PHOTOS.lipoPdb,
  },
  {
    title: "Calibrating ToF LiDAR + IMU odometry in ROS 2",
    meta: "Lab guide · 8 min",
    href: "#catalog",
    image: PHOTOS.lidarImu,
  },
  {
    title: "Arduino GIGA real-time loop paired with Pi vision",
    meta: "Firmware · 6 min",
    href: "#catalog",
    image: PHOTOS.arduinoGiga,
  },
];

export const FAQ = [
  {
    id: "shipping",
    title: "When do in-stock boards ship?",
    content: "Orders placed before 16:00 local warehouse time ship the same business day in conductive ESD bags with desiccant cards.",
  },
  {
    id: "edu",
    title: "Do you accept university purchase orders?",
    content: "Yes. Verified university labs, FIRST teams and research groups qualify for Net-30 terms and 15% academic pricing with code LAB15.",
  },
  {
    id: "docs",
    title: "Are STEP models and KiCad footprints included?",
    content: "Every Trace-designed carrier board and mechanical frame links directly to downloadable STEP assemblies, pinout PDFs and KiCad symbols.",
  },
  {
    id: "warranty",
    title: "What happens if a board arrives DOA?",
    content: "We bench-test random lot samples before sealing and replace any DOA controller or actuator within 48 hours at zero return cost.",
  },
];
