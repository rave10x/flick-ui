// Set NEXT_PUBLIC_BASE_PATH to an empty string to use your own public/trace-assets folder.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "https://flick-ui.vercel.app";
const asset = (file: string) => `${BASE}/trace-assets/${file}`;

export const PHOTOS = {
  heroCarrier: asset("hero-carrier.jpg"),
  pi5: asset("pi5-board.jpg"),
  arduinoGiga: asset("arduino-giga.jpg"),
  smartServo: asset("smart-servo.jpg"),
  nema17Stepper: asset("nema17-stepper.jpg"),
  lidarImu: asset("lidar-imu.jpg"),
  lipoPdb: asset("lipo-pdb.jpg"),
  roverChassis: asset("rover-chassis.jpg"),
  roboticArm: asset("robotic-arm.jpg"),
  motorPcb: asset("motor-pcb.jpg"),
};
