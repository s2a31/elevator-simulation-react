import Shaft from './Shaft.jsx';
import FloorControls from './FloorControls.jsx';

function Floor({
  floor,
  pendingRequests,
  elevatorsState,
  carRefCallbacks,
  onPanelButtonClick,
  onCallButtonClick,
}) {
  return (
    <div className="floor" data-floor={floor.num}>
      <Shaft
        elevatorId="elevator1"
        floorNum={floor.num}
        elevatorState={elevatorsState.elevator1}
        pendingRequests={pendingRequests}
        carRefCallback={carRefCallbacks.elevator1}
        onPanelButtonClick={onPanelButtonClick}
      />
      <FloorControls
        floor={floor}
        pendingRequests={pendingRequests}
        elevatorsState={elevatorsState}
        onCallButtonClick={onCallButtonClick}
      />
      <Shaft
        elevatorId="elevator2"
        floorNum={floor.num}
        elevatorState={elevatorsState.elevator2}
        pendingRequests={pendingRequests}
        carRefCallback={carRefCallbacks.elevator2}
        onPanelButtonClick={onPanelButtonClick}
      />
    </div>
  );
}

export default Floor;
