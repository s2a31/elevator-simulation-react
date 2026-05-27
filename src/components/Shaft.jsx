import ElevatorCar from './ElevatorCar.jsx';

function Shaft({
  elevatorId,
  floorNum,
  elevatorState,
  pendingRequests,
  carRefCallback,
  onPanelButtonClick,
}) {
  const isGroundFloor = floorNum === 0;
  const dirArrow =
    elevatorState.direction === 'up' ? '↑' : elevatorState.direction === 'down' ? '↓' : '';
  const floorLabel = elevatorState.currentFloor === 0 ? 'G' : elevatorState.currentFloor;

  return (
    <div className="shaft">
      <h2>
        <span className="floor-indicator" data-elevator={elevatorId}>
          {floorLabel}
        </span>
        <span className="direction-indicator" data-elevator={elevatorId}>
          {dirArrow}
        </span>
      </h2>
      {isGroundFloor && (
        <ElevatorCar
          elevatorId={elevatorId}
          elevatorState={elevatorState}
          pendingRequests={pendingRequests}
          carRef={carRefCallback}
          onPanelButtonClick={onPanelButtonClick}
        />
      )}
    </div>
  );
}

export default Shaft;
