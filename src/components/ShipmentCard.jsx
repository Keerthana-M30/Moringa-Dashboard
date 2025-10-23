import React from "react";
import {
  Container,
  MapPin,
  ArrowDown,
  Box,
  User,
  ChevronRight,
} from "lucide-react";
import { STATUS, EMPLOYEES, StatusMap } from "../utils/constants";

// Component for an individual Shipment Card
const ShipmentCard = ({
  shipment,
  onUpdateStatus,
  onAssignStaff,
  currentRole,
  currentStaffId,
}) => {
  const {
    id,
    name,
    status,
    container,
    destination,
    quantity,
    productType,
    assignedToId,
  } = shipment;
  const currentStatus = StatusMap[status];

  const assignedStaff = EMPLOYEES.find((e) => e.id === assignedToId);

  // Define the linear flow of the shipment process
  const getNextStatus = (current) => {
    const order = Object.keys(STATUS);
    const currentIndex = order.indexOf(current);
    return order[currentIndex + 1] || STATUS.DELIVERED;
  };

  const nextStatusKey = getNextStatus(status);
  const isDelivered = status === STATUS.DELIVERED;
  const nextStatus = isDelivered
    ? StatusMap[STATUS.DELIVERED]
    : StatusMap[nextStatusKey];

  // Logic for UI visibility based on role/assignment
  const isAdmin = currentRole === "Admin";
  const isAssignedToMe = currentStaffId && assignedToId === currentStaffId;

  // Determine which staff members can be assigned to the current stage
  const currentTeamRequirement = currentStatus.assignedTeam;
  const assignableStaff = EMPLOYEES.filter(
    (e) => e.team === currentTeamRequirement || isAdmin
  );

  return (
    <div
      className={`
      flex flex-col p-3 sm:p-4 mb-2 rounded-xl shadow-md transition-all duration-300
      bg-white border-l-4
      ${isDelivered ? "opacity-80 shadow-sm" : "hover:shadow-lg"}
      ${currentStatus.color.match(/border-\w+-\d+/g)[0]}
    `}
    >
      {/* Row 1: Title and Status Badge */}
      <div className="flex justify-between items-start mb-2">
        <h4
          className={`text-sm sm:text-base font-bold ${
            isDelivered ? "text-gray-500" : "text-gray-800"
          }`}
        >
          {name} <span className="text-xs sm:text-sm">(ID: {id})</span>
        </h4>
      </div>

      {/* Row 2: Inventory and Logistics Info */}
      <div className="flex flex-wrap gap-x-2 sm:gap-x-3 gap-y-1 text-[10px] sm:text-xs text-gray-600 border-t border-gray-100 pt-2">
        <div className="flex items-center space-x-1 font-medium">
          <Container className="h-3 w-3 text-indigo-400 flex-shrink-0" />
          <span className="text-gray-800 truncate max-w-[80px] sm:max-w-none">
            {container}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <MapPin className="h-3 w-3 text-teal-400 flex-shrink-0" />
          <span className="truncate max-w-[70px] sm:max-w-none">
            To: {destination}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <ArrowDown className="h-3 w-3 text-gray-400 flex-shrink-0" />
          <span className="truncate max-w-[70px] sm:max-w-none">
            {quantity}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Box className="h-3 w-3 text-gray-400 flex-shrink-0" />
          <span className="truncate max-w-[70px] sm:max-w-none">
            {productType}
          </span>
        </div>
      </div>

      {/* Row 3: Assignment and Control */}
      <div className="flex flex-col justify-between items-start mt-2 sm:mt-3 pt-2 border-t border-gray-100 w-full">
        {/* Assignment Info / Dropdown */}
        <div className="flex items-center space-x-2 w-full mb-2">
          <User className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500 flex-shrink-0" />
          {isAdmin ? (
            // Admin View: Assignment Dropdown
            <select
              value={assignedToId}
              onChange={(e) => onAssignStaff(id, e.target.value)}
              className="p-1 text-xs sm:text-sm border rounded-lg bg-gray-50 hover:bg-white transition w-full"
              title={`Assigned to ${assignedStaff?.name || "Unassigned"}`}
            >
              <option value="">Unassigned</option>
              {assignableStaff.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.team})
                </option>
              ))}
            </select>
          ) : (
            // Staff View: Read-only Assignment
            <span
              className={`text-xs sm:text-sm font-medium ${
                assignedToId ? "text-gray-800" : "text-red-500"
              } truncate max-w-[calc(100%-20px)]`}
            >
              <span className="hidden xs:inline">Assigned to:</span>{" "}
              {assignedStaff?.name || "Unassigned"}
            </span>
          )}
        </div>

        {/* Next Stage Button */}
        <button
          onClick={() => onUpdateStatus(id, nextStatusKey)}
          disabled={isDelivered || (currentRole === "Staff" && !isAssignedToMe)}
          className={`
            flex items-center justify-center space-x-1 px-2 py-1 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-medium w-full
            rounded-lg transition duration-150 ease-in-out shadow-sm
            ${
              isDelivered || (currentRole === "Staff" && !isAssignedToMe)
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-teal-600 text-white hover:bg-teal-700"
            }
          `}
          title={
            isDelivered
              ? "Shipment completed"
              : currentRole === "Staff" && !isAssignedToMe
              ? "Only assigned staff can advance the stage."
              : `Click to transition to: ${nextStatus.label}`
          }
        >
          {isDelivered ? (
            <span className="text-[10px] sm:text-xs">COMPLETED</span>
          ) : (
            <>
              <span className="hidden xs:inline">Advance to:</span>{" "}
              <span className="xs:hidden">→</span> {nextStatus.label}
              <ChevronRight className="h-2 w-2 sm:h-3 sm:w-3 ml-1" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ShipmentCard;
