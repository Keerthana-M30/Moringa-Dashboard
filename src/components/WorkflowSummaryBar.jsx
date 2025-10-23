import React from "react";
import { ChevronRight } from "lucide-react";
import { STATUS, StatusMap, ROLES } from "../utils/constants";

/**
 * Renders a compact, horizontal summary of the entire logistics flow.
 * Crucial for mobile view to show the status counts at a glance.
 */
const WorkflowSummaryBar = ({
  groupedShipments,
  currentRole,
  currentStaffId,
}) => {
  // Determine which shipments are visible to the current user (Staff only sees their own active/all delivered)
  const getVisibleCount = (statusKey) => {
    const shipmentsInStage = groupedShipments[statusKey] || [];

    if (currentRole === ROLES.ADMIN) {
      return shipmentsInStage.length;
    }

    // Staff view logic
    if (statusKey === STATUS.DELIVERED) {
      return shipmentsInStage.length; // Staff sees all delivered
    }

    // Staff sees only active shipments assigned to them
    return shipmentsInStage.filter((s) => s.assignedToId === currentStaffId)
      .length;
  };

  return (
    <div className="p-2 sm:p-3 bg-white rounded-xl shadow-lg border mb-4 sm:mb-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
      <p className="text-xs font-semibold text-gray-500 mb-2 hidden xs:block">
        Logistics Workflow Snapshot:
      </p>
      <div className="flex justify-between items-center space-x-1 sm:space-x-3 md:space-x-4">
        {Object.keys(STATUS).map((statusKey, index) => {
          const statusInfo = StatusMap[statusKey];
          const count = getVisibleCount(statusKey);
          const isLast = index === Object.keys(STATUS).length - 1;

          return (
            <React.Fragment key={statusKey}>
              <div className="flex flex-col items-center flex-shrink-0 min-w-[40px] sm:min-w-[50px]">
                <div
                  className={`flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-full ${statusInfo.color} shadow-md`}
                >
                  {React.createElement(statusInfo.icon, {
                    className: "h-3 w-3 sm:h-4 sm:w-4",
                  })}
                </div>
                <span className="text-sm font-bold mt-1 text-gray-800">
                  {count}
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 hidden sm:block">
                  {statusInfo.label}
                </span>
                <span className="text-[9px] text-gray-500 sm:hidden text-center">
                  {statusInfo.label.split(" ")[0]}
                </span>
              </div>
              {/* Arrow between stages (hidden for the last stage) */}
              {!isLast && (
                <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 flex-shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default WorkflowSummaryBar;
