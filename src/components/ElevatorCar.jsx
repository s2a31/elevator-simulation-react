import { floors } from '../elevator/config.js';

const MAX_FLOOR = floors[floors.length - 1].num;
const PANEL_FLOORS = Array.from({ length: MAX_FLOOR + 1 }, (_, i) => MAX_FLOOR - i);

function getPanelButtonColor(floorNum, elevatorState, pendingRequests, elevatorId) {
  const isCurrentFloor = elevatorState.currentFloor === floorNum;
  const isJustArrived = elevatorState.justArrivedFloor === floorNum;

  if (isJustArrived || (isCurrentFloor && !elevatorState.isMoving)) {
    return 'green';
  }

  const isRequested = pendingRequests.some(
    (r) => r.type === 'panel' && r.floor === floorNum && r.elevator === elevatorId
  );
  return isRequested ? 'orange' : 'white';
}

function ElevatorCar({ elevatorId, elevatorState, pendingRequests, carRef, onPanelButtonClick }) {
  return (
    <div className={`elevator ${elevatorId}`} data-elevator={elevatorId} ref={carRef}>
      <div className="panel">
        {PANEL_FLOORS.map((floorNum) => {
          const isCurrentFloor = elevatorState.currentFloor === floorNum;
          const color = getPanelButtonColor(floorNum, elevatorState, pendingRequests, elevatorId);

          return (
            <button
              key={floorNum}
              className="panel-btn"
              data-floor={floorNum}
              data-elevator={elevatorId}
              style={{ color }}
              disabled={isCurrentFloor}
              onClick={() => onPanelButtonClick(floorNum, elevatorId)}
            >
              {floorNum === 0 ? 'G' : floorNum}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ElevatorCar;
