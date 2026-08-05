// Run with: node scripts/validate-data.js
// Checks departments.json, services.json, and locations.json for typo'd
// IDs and missing fields before they silently break a location.
const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");

function load(file) {
  return JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf-8"));
}

const departments = load("departments.json");
const services = load("services.json");
const locations = load("locations.json");

const deptIds = new Set(departments.map((d) => d.id));
const serviceIds = new Set(services.map((s) => s.id));
const errors = [];
const warnings = [];

// --- Duplicate ID checks ---
function checkDuplicates(items, label) {
  const seen = new Set();
  items.forEach((item) => {
    if (seen.has(item.id)) errors.push(`Duplicate ${label} id: '${item.id}'`);
    seen.add(item.id);
  });
}
checkDuplicates(departments, "department");
checkDuplicates(services, "service");
checkDuplicates(locations, "location");

// --- Reference checks ---
services.forEach((s) => {
  s.departmentIds.forEach((id) => {
    if (!deptIds.has(id)) errors.push(`Service '${s.id}' references unknown department '${id}'`);
  });
});

const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

locations.forEach((loc) => {
  if (!loc.id) errors.push("A location is missing an 'id' field");
  if (!loc.name) errors.push(`Location '${loc.id}' is missing a 'name'`);

  loc.departmentIds.forEach((id) => {
    if (!deptIds.has(id)) errors.push(`Location '${loc.id}' references unknown department '${id}'`);
  });
  loc.serviceIds.forEach((id) => {
    if (!serviceIds.has(id)) errors.push(`Location '${loc.id}' references unknown service '${id}'`);
  });
  if (loc.serviceIds.length === 0) {
    warnings.push(`Location '${loc.id}' has no services listed — it won't appear in any service search`);
  }

  days.forEach((d) => {
    if (!(d in (loc.hours || {}))) errors.push(`Location '${loc.id}' is missing hours entry for '${d}'`);
  });

  const lat = loc.coordinates?.lat;
  const lng = loc.coordinates?.lng;
  if (typeof lat !== "number" || typeof lng !== "number") {
    errors.push(`Location '${loc.id}' has invalid or missing coordinates`);
  } else if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    errors.push(`Location '${loc.id}' has out-of-range coordinates (lat: ${lat}, lng: ${lng})`);
  }
});

console.log(`Checked ${departments.length} departments, ${services.length} services, ${locations.length} locations.\n`);

if (warnings.length) {
  console.log("Warnings:");
  warnings.forEach((w) => console.log("  -", w));
  console.log("");
}

if (errors.length) {
  console.log("Errors:");
  errors.forEach((e) => console.log("  -", e));
  process.exit(1);
}

console.log("✓ All data is valid.");
