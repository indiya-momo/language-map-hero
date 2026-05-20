import os from "os";

const port = process.env.PORT || "3001";

function pickLanIp() {
  const nets = os.networkInterfaces();
  for (const entries of Object.values(nets)) {
    for (const entry of entries || []) {
      if (entry.family !== "IPv4" || entry.internal) continue;
      if (entry.address.startsWith("192.168.")) return entry.address;
    }
  }
  for (const entries of Object.values(nets)) {
    for (const entry of entries || []) {
      if (entry.family === "IPv4" && !entry.internal) return entry.address;
    }
  }
  return "127.0.0.1";
}

const ip = pickLanIp();
console.log("");
console.log("모바일에서 이 주소로 접속하세요 (포트 3001):");
console.log(`  http://${ip}:${port}`);
console.log("");
console.log("PC에서 먼저 실행: npm start");
console.log("같은 Wi‑Fi인지 확인하세요. 연결 안 되면 방화벽에서 Node.js 허용.");
console.log("");
