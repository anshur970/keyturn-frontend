import { db } from "./db.js";
import { ROLES } from "../auth/roles.js";

export function seedIfEmpty() {
  const data = db.raw.get();
  if (data.users.length) return;

  // Users
  db.users.create({ name: "John Admin", email: "admin@keyturn.dev", password: "1234", role: ROLES.ADMIN });
  db.users.create({ name: "Amina Agent", email: "agent@keyturn.dev", password: "1234", role: ROLES.AGENT });
  db.users.create({ name: "Chris Customer", email: "customer@keyturn.dev", password: "1234", role: ROLES.CUSTOMER });

  // Customers / Agents
  db.customers.create({ name: "Chris Customer", phone: "+1 555-0101", email: "customer@keyturn.dev" });
  db.agents.create({ name: "Amina Agent", phone: "+1 555-0202", email: "agent@keyturn.dev" });

  // Vehicles
  db.vehicles.create({
    name: "Toyota Camry",
    year: 2023,
    color: "Pearl White",
    license: "ABC-123",
    mileage: 15420,
    category: "Midsize",
    dailyRate: 89,
    status: "available",
    nextService: "2024-04-15",
    features: ["Automatic", "AC", "Bluetooth"],
  });

  db.vehicles.create({
    name: "Honda CR-V",
    year: 2023,
    color: "Metallic Blue",
    license: "XYZ-789",
    mileage: 8750,
    category: "SUV",
    dailyRate: 125,
    status: "rented",
    nextService: "2024-05-01",
    features: ["AWD", "Automatic", "AC"],
  });

  db.vehicles.create({
    name: "BMW 3 Series",
    year: 2024,
    color: "Jet Black",
    license: "BMW-001",
    mileage: 3200,
    category: "Luxury",
    dailyRate: 199,
    status: "available",
    nextService: "2024-04-30",
    features: ["Automatic", "AC", "Navigation"],
  });

  // Rate plans
  db.ratePlans.create({ name: "Standard Daily", baseDaily: 89, deposit: 200, insurance: "Basic" });
  db.ratePlans.create({ name: "Premium Daily", baseDaily: 129, deposit: 300, insurance: "Premium" });

  // Reservation (hold)
  db.reservations.create({
    customerName: "Chris Customer",
    vehicleName: "Toyota Camry",
    startDate: "2024-04-10",
    endDate: "2024-04-12",
    ratePlan: "Standard Daily",
    deposit: 200,
    insurance: "Basic",
  });

  // Driver verification request
  db.driverVerifications.create({
    customerName: "Chris Customer",
    licenseNumber: "D123-456-789",
    licenseState: "CA",
    expiry: "2027-10-01",
    notes: "Upload ID + selfie",
  });

  // Damage report
  db.damageReports.create({
    vehicleName: "Honda CR-V",
    summary: "Scratch on rear bumper",
    severity: "minor",
    costEstimate: 150,
  });

  // Invoice
  db.invoices.create({
    reservationId: "—",
    customerName: "Chris Customer",
    amount: 378,
    items: [
      { label: "2 days rental", amount: 178 },
      { label: "Deposit", amount: 200 },
    ],
  });
}
