import React from "react";
import { User, CheckCircle } from "lucide-react";
import { EMPLOYEES } from "../utils/constants";

/**
 * Component for an individual Task Card, displayed alongside Shipments.
 */
const TaskCard = ({
  task,
  onToggleCompletion,
  currentRole,
  currentStaffId,
  shipments,
}) => {
  const { taskId, shipmentId, description, isCompleted, assignedToId } = task;
  const isAdmin = currentRole === "Admin";
  const isAssignedToMe = currentStaffId && assignedToId === currentStaffId;

  const assignedStaff = EMPLOYEES.find((e) => e.id === assignedToId);
  const associatedShipment = shipments.find((s) => s.id === shipmentId);

  // Determine visibility for Staff view (only sees tasks assigned to them, or all completed tasks)
  if (currentRole === "Staff" && !isAssignedToMe && !isCompleted) {
    return null;
  }

  // Determine if the task should be disabled (completed, or not assigned to staff in staff view)
  const isDisabled =
    isCompleted || (currentRole === "Staff" && !isAssignedToMe);

  return (
    <div
      className={`
      p-2 sm:p-3 mt-2 rounded-lg shadow-sm border
      transition-all duration-200
      ${
        isCompleted
          ? "bg-gray-100 border-gray-300 opacity-70"
          : "bg-white border-blue-200 hover:shadow-md"
      }
    `}
    >
      <div className="flex items-start space-x-2 sm:space-x-3">
        {/* Checkbox / Completion Toggle */}
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggleCompletion(taskId)}
          disabled={isDisabled && !isAdmin} // Admin can toggle completed tasks if needed
          className={`mt-1 h-4 w-4 rounded transition duration-150 ${
            isCompleted
              ? "text-green-500 border-green-500"
              : "text-blue-500 border-blue-300 focus:ring-blue-500"
          }`}
        />

        {/* Task Details */}
        <div className="flex-1 min-w-0">
          <p
            className={`text-xs sm:text-sm font-medium ${
              isCompleted ? "line-through text-gray-500" : "text-gray-800"
            }`}
          >
            {description}
          </p>
          <div className="flex flex-wrap gap-x-2 text-[10px] sm:text-xs mt-1 text-gray-500">
            {associatedShipment && (
              <span className="font-semibold text-indigo-500 truncate max-w-[100px] sm:max-w-none">
                <span className="hidden xs:inline">Shipment:</span> #
                {associatedShipment.id}
              </span>
            )}
            <span
              className={`flex items-center space-x-1 ${
                isAssignedToMe ? "text-indigo-600 font-bold" : "text-gray-500"
              }`}
            >
              <User className="h-3 w-3 flex-shrink-0" />
              <span className="truncate max-w-[80px] sm:max-w-none">
                {assignedStaff?.name || "Unassigned"}
              </span>
            </span>
            {isCompleted && (
              <span className="flex items-center space-x-1 text-green-600 font-semibold">
                <CheckCircle className="h-3 w-3 flex-shrink-0" />
                <span className="hidden xs:inline">Done</span>
                <span className="xs:hidden">✓</span>
              </span>
            )}
            {!isCompleted && !isAssignedToMe && currentRole === "Staff" && (
              <span className="text-red-500 font-medium text-[9px] sm:text-xs">
                <span className="hidden xs:inline">(Not assigned to you)</span>
                <span className="xs:hidden">(Not yours)</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
