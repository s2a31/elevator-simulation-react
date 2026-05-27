import { floors } from '../elevator/config.js';
import { useElevatorSimulation } from '../elevator/useElevatorSimulation.js';
import Floor from './Floor.jsx';

function Building() {
  const { state, carRefCallbacks, handlePanelButtonClick, handleCallButtonClick } =
    useElevatorSimulation();
  const { pendingRequests, elevators } = state;

  return (
    <div className="container">
      {floors.map((floor) => (
        <Floor
          key={floor.num}
          floor={floor}
          pendingRequests={pendingRequests}
          elevatorsState={elevators}
          carRefCallbacks={carRefCallbacks}
          onPanelButtonClick={handlePanelButtonClick}
          onCallButtonClick={handleCallButtonClick}
        />
      ))}
    </div>
  );
}

export default Building;
