import React, { useState, useMemo } from "react";
import { ListChecks, Users, User, Clock, ListTodo } from "lucide-react";
import WorkflowSummaryBar from "./components/WorkflowSummaryBar";
import TaskCard from "./components/TaskCard";
import ShipmentCard from "./components/ShipmentCard";
import {
  STATUS,
  ROLES,
  initialShipments,
  initialTasks,
  StatusMap,
  EMPLOYEES,
} from "./utils/constants";

// Main Application Component
const App = () => {
  const [shipments, setShipments] = useState(initialShipments);
  const [tasks, setTasks] = useState(initialTasks);
  const [currentRole, setCurrentRole] = useState(ROLES.ADMIN);
  const [currentStaffId, setCurrentStaffId] = useState("I001"); // Default staff member for Staff View

  // --- Shipment Handlers ---
  const handleUpdateStatus = (id, newStatus) => {
    setShipments((prevShipments) =>
      prevShipments.map((shipment) =>
        shipment.id === id ? { ...shipment, status: newStatus } : shipment
      )
    );
  };

  const handleAssignStaff = (id, staffId) => {
    setShipments((prevShipments) =>
      prevShipments.map((shipment) =>
        shipment.id === id ? { ...shipment, assignedToId: staffId } : shipment
      )
    );
  };

  // --- Task Handlers ---
  const handleToggleTaskCompletion = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.taskId === taskId
          ? { ...task, isCompleted: !task.isCompleted }
          : task
      )
    );
  };

  // Group shipments by status for the columnar view
  const groupedShipments = useMemo(() => {
    return shipments.reduce((acc, shipment) => {
      acc[shipment.status] = acc[shipment.status] || [];
      acc[shipment.status].push(shipment);
      return acc;
    }, {});
  }, [shipments]);

  // Group tasks by status for the columnar view
  const groupedTasks = useMemo(() => {
    return tasks.reduce((acc, task) => {
      acc[task.statusKey] = acc[task.statusKey] || [];
      acc[task.statusKey].push(task);
      return acc;
    }, {});
  }, [tasks]);

  // Calculate summary counts
  const totalShipments = shipments.length;
  const deliveredCount = shipments.filter(
    (s) => s.status === STATUS.DELIVERED
  ).length;
  const inProgressCount = totalShipments - deliveredCount;

  return (
    <div className="min-h-screen bg-gray-50 p-2 sm:p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-4 sm:mb-6 p-4 sm:p-6 bg-white rounded-2xl shadow-xl border-t-4 border-teal-600">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <ListChecks className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600 flex-shrink-0" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Moringa Export Operations Dashboard
            </h1>
          </div>
          <p className="mt-2 text-xs sm:text-sm text-gray-600">
            Unified view of inventory, shipment stage, and staff assignment.
          </p>
        </header>

        {/* --- VIEW CONTROL & SUMMARY --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-4">
          {/* Summary Block */}
          <div className="md:col-span-2 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 bg-teal-50 rounded-xl border border-teal-300 shadow-md flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-teal-600">
                {inProgressCount}
              </span>
              <span className="text-xs sm:text-sm font-medium text-gray-600 text-center">
                Active Shipments
              </span>
            </div>
            <div className="p-3 sm:p-4 bg-green-50 rounded-xl border border-green-300 shadow-md flex flex-col items-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-600">
                {deliveredCount}
              </span>
              <span className="text-xs sm:text-sm font-medium text-gray-600 text-center">
                Delivered Shipments
              </span>
            </div>
          </div>

          {/* Role Switcher */}
          <div className="md:col-span-2 p-3 sm:p-4 bg-white rounded-xl shadow-md border">
            <p className="text-xs sm:text-sm font-semibold mb-2 text-gray-700">
              Current View/User Role
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-4">
              <button
                onClick={() => setCurrentRole(ROLES.ADMIN)}
                className={`px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                  currentRole === ROLES.ADMIN
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                <Users className="inline-block h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Admin View
              </button>
              <button
                onClick={() => setCurrentRole(ROLES.STAFF)}
                className={`px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                  currentRole === ROLES.STAFF
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                <User className="inline-block h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Staff View
              </button>
            </div>
            {/* Staff Selection for Staff View */}
            {currentRole === ROLES.STAFF && (
              <div className="mt-3">
                <label className="text-xs text-gray-500 block mb-1">
                  Viewing as:
                </label>
                <select
                  value={currentStaffId}
                  onChange={(e) => setCurrentStaffId(e.target.value)}
                  className="p-2 border rounded-lg text-xs sm:text-sm bg-white w-full max-w-xs"
                >
                  {EMPLOYEES.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name} ({e.team} Team)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
        {/* --- END VIEW CONTROL & SUMMARY --- */}

        {/* --- WORKFLOW SUMMARY BAR (Mobile Priority) --- */}
        <WorkflowSummaryBar
          groupedShipments={groupedShipments}
          currentRole={currentRole}
          currentStaffId={currentStaffId}
        />

        {/* --- LOGISTICS FLOW: KANBAN STYLE --- */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {Object.keys(STATUS).map((statusKey) => {
            const statusInfo = StatusMap[statusKey];
            const shipmentsInStage = groupedShipments[statusKey] || [];
            const tasksInStage = groupedTasks[statusKey] || [];

            // Filter shipments and tasks based on currentRole and currentStaffId for correct count and display
            const visibleShipments = shipmentsInStage.filter((shipment) => {
              const isDelivered = shipment.status === STATUS.DELIVERED;

              if (currentRole === ROLES.ADMIN) {
                return true;
              }

              const isAssignedToMe =
                currentStaffId && shipment.assignedToId === currentStaffId;
              return isAssignedToMe || isDelivered;
            });

            // Filter tasks for visibility
            const visibleTasks = tasksInStage.filter((task) => {
              if (currentRole === ROLES.ADMIN) {
                return true;
              }

              const isAssignedToMe =
                currentStaffId && task.assignedToId === currentStaffId;
              return isAssignedToMe || task.isCompleted; // Staff sees their active tasks + all completed tasks
            });

            const pendingTasksCount = visibleTasks.filter(
              (t) => !t.isCompleted
            ).length;

            return (
              <div
                key={statusKey}
                className={`flex flex-col space-y-3 p-3 sm:p-4 rounded-xl shadow-lg bg-white/70 backdrop-blur-sm ${
                  statusKey === STATUS.DELIVERED ? "lg:col-span-1" : ""
                }`}
                style={{ minHeight: "250px" }}
              >
                {/* Stage Header/Column Title */}
                <div
                  className={`
                      flex flex-col items-center p-2 sm:p-3 rounded-lg shadow-md border-b-4
                      ${statusInfo.color.replace(
                        /border-\w+-\d+/g,
                        "border-current"
                      )}
                      ${statusInfo.color
                        .match(/border-\w+-\d+/g)[0]
                        .replace("border", "text")}
                      bg-white
                  `}
                >
                  <div
                    className={`flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm font-bold p-1 rounded-full ${statusInfo.color}`}
                  >
                    {React.createElement(statusInfo.icon, {
                      className: "h-3 w-3 sm:h-4 sm:w-4",
                    })}
                    <span className="hidden xs:block">{statusInfo.label}</span>
                  </div>
                  <span className="text-xl sm:text-2xl font-extrabold mt-1 text-gray-800">
                    {visibleShipments.length}
                  </span>
                  <span className="text-xs text-gray-500 text-center">
                    <span className="xs:hidden">Active</span>
                    <span className="hidden xs:block">Active Shipments</span>
                  </span>
                  {pendingTasksCount > 0 && (
                    <span className="flex items-center text-xs font-semibold text-red-500 mt-1">
                      <Clock className="h-3 w-3 mr-1" /> {pendingTasksCount}{" "}
                      <span className="hidden xs:inline">Pending Tasks</span>
                      <span className="xs:hidden">Pending</span>
                    </span>
                  )}
                </div>

                {/* Shipment Cards for this stage - Scrollable Container */}
                <div className="flex flex-col space-y-2 sm:space-y-3 overflow-y-auto pr-1 flex-grow">
                  <h3 className="text-xs sm:text-sm font-semibold text-gray-700 mt-2 mb-1">
                    <span className="hidden xs:inline">Shipment Tracking</span>
                    <span className="xs:hidden">Shipments</span> (
                    {visibleShipments.length})
                  </h3>
                  {visibleShipments.map((shipment) => (
                    <ShipmentCard
                      key={shipment.id}
                      shipment={shipment}
                      onUpdateStatus={handleUpdateStatus}
                      onAssignStaff={handleAssignStaff}
                      currentRole={currentRole}
                      currentStaffId={currentStaffId}
                    />
                  ))}
                  {visibleShipments.length === 0 && (
                    <div className="text-center p-3 sm:p-4 text-gray-400 text-xs sm:text-sm italic border-dashed border-2 rounded-lg">
                      No shipments in this stage.
                    </div>
                  )}

                  {/* Tasks for this stage - Clearly Separated */}
                  <h3 className="text-xs sm:text-sm font-semibold text-gray-700 mt-3 sm:mt-4 mb-1 border-t pt-2 sm:pt-3 flex items-center space-x-1">
                    <ListTodo className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500" />
                    <span>
                      <span className="hidden xs:inline">Stage Tasks</span>
                      <span className="xs:hidden">Tasks</span> (
                      {visibleTasks.length})
                    </span>
                  </h3>
                  {visibleTasks.map((task) => (
                    <TaskCard
                      key={task.taskId}
                      task={task}
                      onToggleCompletion={handleToggleTaskCompletion}
                      currentRole={currentRole}
                      currentStaffId={currentStaffId}
                      shipments={shipments} // Pass shipments for lookup
                    />
                  ))}
                  {visibleTasks.length === 0 && (
                    <div className="text-center p-3 sm:p-4 text-gray-400 text-xs italic">
                      No tasks for this stage/user.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>
        {/* --- END LOGISTICS FLOW --- */}
      </div>
    </div>
  );
};

export default App;
