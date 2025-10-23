// Shipment Stage definitions
export const STATUS = {
  LOADING_INDIA: "LOADING_INDIA", // India Team handles this
  TRANSIT_OCEAN: "TRANSIT_OCEAN", // Indonesia Team monitors
  CUSTOMS_JAKARTA: "CUSTOMS_JAKARTA", // Indonesia Team handles this
  DISTRIBUTION_ISLANDS: "DISTRIBUTION_ISLANDS", // Indonesia Team handles this
  DELIVERED: "DELIVERED",
};

export const ROLES = {
  ADMIN: "Admin",
  STAFF: "Staff",
};

import {
  Truck,
  Ship,
  Scale,
  MapPin,
  CheckCircle,
  Factory,
  Globe,
} from "lucide-react";

// Employee Data (Realistic Indian and Indonesian Names)
export const EMPLOYEES = [
  // India Team (Loading/Sourcing)
  { id: "I001", name: "Ravi Sharma", team: "India", icon: Factory },
  { id: "I002", name: "Priya Singh", team: "India", icon: Factory },
  // Indonesia Team (Logistics/Distribution)
  { id: "J001", name: "Ayu Lestari", team: "Indonesia", icon: Globe },
  { id: "J002", name: "Budi Santoso", team: "Indonesia", icon: Globe },
];

// Map status to visual styles and icons
export const StatusMap = {
  [STATUS.LOADING_INDIA]: {
    label: "Loading (IN)",
    icon: Truck,
    color: "bg-indigo-100 text-indigo-700 border-indigo-500",
    assignedTeam: "India",
  },
  [STATUS.TRANSIT_OCEAN]: {
    label: "Transit",
    icon: Ship,
    color: "bg-blue-100 text-blue-700 border-blue-500",
    assignedTeam: "Indonesia", // Indonesia team monitors/takes over here
  },
  [STATUS.CUSTOMS_JAKARTA]: {
    label: "Customs (JKT)",
    icon: Scale,
    color: "bg-yellow-100 text-yellow-700 border-yellow-500",
    assignedTeam: "Indonesia",
  },
  [STATUS.DISTRIBUTION_ISLANDS]: {
    label: "Distribution",
    icon: MapPin,
    color: "bg-teal-100 text-teal-700 border-teal-500",
    assignedTeam: "Indonesia",
  },
  [STATUS.DELIVERED]: {
    label: "Delivered",
    icon: CheckCircle,
    color: "bg-green-100 text-green-700 border-green-500",
    assignedTeam: null,
  },
};

// Initial Shipment Data
export const initialShipments = [
  {
    id: 101,
    name: "Moringa Powder Shipment",
    status: STATUS.DELIVERED,
    container: "CTNR-IN045",
    destination: "Bali",
    quantity: "20,000 kg",
    productType: "Powder",
    assignedToId: "J001",
  },
  {
    id: 102,
    name: "Moringa Leaf Bulk",
    status: STATUS.CUSTOMS_JAKARTA,
    container: "CTNR-IN046",
    destination: "Jakarta Hub",
    quantity: "40,000 kg",
    productType: "Dried Leaf",
    assignedToId: "J002",
  },
  {
    id: 103,
    name: "Processed Seed Oil",
    status: STATUS.TRANSIT_OCEAN,
    container: "CTNR-IN047",
    destination: "Surabaya",
    quantity: "5,000 Liters",
    productType: "Seed Oil",
    assignedToId: "J001",
  },
  {
    id: 104,
    name: "New Order: Bulk Leaf",
    status: STATUS.LOADING_INDIA,
    container: "CTNR-IN048",
    destination: "Lombok",
    quantity: "10,000 kg",
    productType: "Dried Leaf",
    assignedToId: "I001",
  },
  {
    id: 105,
    name: "Urgent Bali Resupply",
    status: STATUS.DISTRIBUTION_ISLANDS,
    container: "BOX-J0012",
    destination: "Bali",
    quantity: "1,000 kg",
    productType: "Powder",
    assignedToId: "J002",
  },
];

// Initial Task Data
export const initialTasks = [
  {
    taskId: 201,
    shipmentId: 104,
    statusKey: STATUS.LOADING_INDIA,
    description: "Verify container sealing certification.",
    isCompleted: false,
    assignedToId: "I001",
  },
  {
    taskId: 202,
    shipmentId: 104,
    statusKey: STATUS.LOADING_INDIA,
    description: "Final count of Moringa leaf bales.",
    isCompleted: true,
    assignedToId: "I001",
  },
  {
    taskId: 203,
    shipmentId: 102,
    statusKey: STATUS.CUSTOMS_JAKARTA,
    description: "Pay import duties and clearance fees.",
    isCompleted: false,
    assignedToId: "J002",
  },
  {
    taskId: 204,
    shipmentId: 103,
    statusKey: STATUS.TRANSIT_OCEAN,
    description: "Track vessel GPS every 24 hours.",
    isCompleted: false,
    assignedToId: "J001",
  },
  {
    taskId: 205,
    shipmentId: 105,
    statusKey: STATUS.DISTRIBUTION_ISLANDS,
    description: "Schedule delivery truck to Bali warehouse.",
    isCompleted: false,
    assignedToId: "J002",
  },
  {
    taskId: 206,
    shipmentId: null,
    statusKey: STATUS.LOADING_INDIA,
    description: "Prepare next week's sourcing list.",
    isCompleted: false,
    assignedToId: "I002",
  },
  {
    taskId: 207,
    shipmentId: 102,
    statusKey: STATUS.CUSTOMS_JAKARTA,
    description: "Arrange inland transport from port to hub.",
    isCompleted: true,
    assignedToId: "J002",
  },
];
