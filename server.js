const path = require("path");
require("dotenv").config();
const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const departments = [
  { id: 1, name: "Prime Minister's Office", category: "Prime Minister Secretariat", address: "PM Secretariat, Constitution Avenue, G-5", sector: "G-5", phone: "+92-51-9206111", website: "https://pmo.gov.pk", description: "Principal administrative office of the Prime Minister of Pakistan.", longitude: 73.0967, latitude: 33.7248 },
  { id: 2, name: "Cabinet Division", category: "Cabinet Secretariat", address: "Cabinet Division, Pak Secretariat, G-5", sector: "G-5", phone: "+92-51-9203297", website: "https://cabinet.gov.pk", description: "Supports the federal cabinet and coordination between ministries.", longitude: 73.0951485, latitude: 33.7319246 },
  { id: 3, name: "Establishment Division", category: "Civil Service Administration", address: "Block A, Pak Secretariat, G-5", sector: "G-5", phone: "+92-51-9202013", website: "https://establishment.gov.pk", description: "Federal public administration and establishment matters.", longitude: 73.0945, latitude: 33.7287 },
  { id: 4, name: "Ministry of Foreign Affairs", category: "Foreign Relations", address: "Constitution Avenue, G-5/1", sector: "G-5", phone: "+92-51-9203100", website: "https://mofa.gov.pk", description: "Conducts Pakistan's external relations and diplomatic affairs.", longitude: 73.1024313, latitude: 33.7186686 },
  { id: 5, name: "Ministry of Interior", category: "Internal Security", address: "Pak Secretariat, G-5", sector: "G-5", phone: "+92-51-9202575", website: "https://moi.gov.pk", description: "Federal interior, civil administration and security affairs.", longitude: 73.0942241, latitude: 33.7341067 },
  { id: 6, name: "Ministry of Finance", category: "Finance", address: "Federal Secretariat, G-5", sector: "G-5", phone: "+92-51-9202004", website: "https://finance.gov.pk", description: "Fiscal policy, public finance and economic coordination.", longitude: 73.0929, latitude: 33.7289 },
  { id: 7, name: "Ministry of Defence", category: "Defence", address: "Ministry of Defence, G-5", sector: "G-5", phone: "+92-51-9201351", website: "https://mod.gov.pk", description: "Civil administration for Pakistan's defence affairs.", longitude: 73.0975, latitude: 33.7298 },
  { id: 8, name: "Ministry of Planning, Development and Special Initiatives", category: "Planning", address: "P-Block, Pak Secretariat, G-5", sector: "G-5", phone: "+92-51-9202395", website: "https://plancomm.gov.pk", description: "National development planning and public-sector initiatives.", longitude: 73.0958, latitude: 33.7295 },
  { id: 9, name: "Ministry of Information and Broadcasting", category: "Media and Information", address: "4th Floor, Cabinet Block, G-5", sector: "G-5", phone: "+92-51-9207468", website: "https://moib.gov.pk", description: "Federal information, broadcasting and media policy.", longitude: 73.0949, latitude: 33.7280 },
  { id: 10, name: "Ministry of Climate Change and Environmental Coordination", category: "Environment", address: "LG & RD Complex, G-5/2", sector: "G-5", phone: "+92-51-9204939", website: "https://mocc.gov.pk", description: "National environmental policy and climate coordination.", longitude: 73.0960757, latitude: 33.7228241 },
  { id: 11, name: "Pakistan Secretariat", category: "Federal Secretariat Complex", address: "Constitution Avenue, G-5/1", sector: "G-5", phone: "+92-51-9203880", website: "https://pakistan.gov.pk", description: "The main complex for federal government ministries and departments.", longitude: 73.0935369, latitude: 33.7295485 },
  { id: 12, name: "Election Commission of Pakistan", category: "Election Administration", address: "Election House, Constitution Avenue, G-5/2", sector: "G-5", phone: "+92-51-9205611", website: "https://ecp.gov.pk", description: "Constitutional body responsible for federal and provincial elections.", longitude: 73.0975493, latitude: 33.7242418 },
  { id: 13, name: "Federal Board of Revenue", category: "Revenue and Tax Administration", address: "Constitution Avenue, G-5/2", sector: "G-5", phone: "+92-51-9208403", website: "https://fbr.gov.pk", description: "Federal taxation and customs administration.", longitude: 73.0957465, latitude: 33.7271645 },
  { id: 14, name: "Ministry of Communications", category: "Transport and Infrastructure", address: "Zero Point, G-5/1", sector: "G-5", phone: "+92-51-9201950", website: "https://communications.gov.pk", description: "Federal roads and communications policy.", longitude: 73.0994, latitude: 33.7224 },
  { id: 15, name: "National Assembly of Pakistan", category: "Legislative Secretariat", address: "Constitution Avenue, G-5/1", sector: "G-5", phone: "+92-51-9221111", website: "https://na.gov.pk", description: "Secretariat and legislative complex of the National Assembly of Pakistan.", longitude: 73.0969743, latitude: 33.7301500 },
  { id: 16, name: "Supreme Court of Pakistan", category: "Judicial Institution", address: "Constitution Avenue, G-5/1", sector: "G-5", phone: "+92-51-9204184", website: "https://supremecourt.gov.pk", description: "Apex constitutional court of Pakistan.", longitude: 73.0983467, latitude: 33.7278087 },
  { id: 17, name: "Auditor General of Pakistan", category: "Audit Institution", address: "Constitution Avenue, G-5/1", sector: "G-5", phone: "+92-51-9224000", website: "https://agp.gov.pk", description: "Federal audit institution responsible for public-sector financial accounts.", longitude: 73.0967260, latitude: 33.7261374 },
  { id: 18, name: "National Archives of Pakistan", category: "Federal Archives", address: "Constitution Avenue, F-5", sector: "F-5", phone: "+92-51-9265050", website: "https://archives.gov.pk", description: "Federal repository and record-preservation institution.", longitude: 73.0944114, latitude: 33.7399622 },
  { id: 19, name: "Senate Secretariat", category: "Legislative Secretariat", address: "Parliament House Complex, G-5/1", sector: "G-5", phone: "+92-51-9221000", website: "https://senate.gov.pk", description: "Secretariat of the Senate of Pakistan.", longitude: 73.0972000, latitude: 33.7305000 },
  { id: 20, name: "Federal Ombudsman Secretariat", category: "Public Grievance Institution", address: "Agha Khan Road, F-6", sector: "F-6", phone: "+92-51-9214182", website: "https://mohtasib.gov.pk", description: "Federal institution for review of administrative complaints.", longitude: 73.0813070, latitude: 33.7310820 }
];

let pool = null;
try {
  const { Pool } = require("pg");
  pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  });
  pool.on("error", () => {});
} catch {
  pool = null;
}

async function getDepartments() {
  if (!pool) return departments;
  try {
    const result = await pool.query(`
      SELECT id, name, category, address, sector, phone, website, description,
             ST_X(geom::geometry) AS longitude,
             ST_Y(geom::geometry) AS latitude
      FROM federal_departments
      ORDER BY name
    `);
    return result.rows;
  } catch (error) {
    console.warn("PostGIS unavailable; serving seed data:", error.code || error.message);
    return departments;
  }
}

app.get("/api/departments", async (req, res) => {
  const rows = await getDepartments();
  res.json(rows);
});

app.get("/api/departments/:id", async (req, res) => {
  const rows = await getDepartments();
  const department = rows.find((item) => String(item.id) === req.params.id);
  if (!department) return res.status(404).json({ error: "Department not found" });
  res.json(department);
});

app.get("/api/health", async (_req, res) => {
  let database = "seed-fallback";
  if (pool) {
    try {
      await pool.query("SELECT 1");
      database = "connected";
    } catch {
      database = "seed-fallback";
    }
  }
  res.json({ status: "ok", database });
});

app.listen(port, () => {
  console.log(`Federal Ministries Web GIS running at http://localhost:${port}`);
});
