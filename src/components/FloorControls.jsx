import { floors } from '../elevator/config.js';

const MAX_FLOOR = floors[floors.length - 1].num;

function FloorControls({ floor, pendingRequests, elevatorsState, onCallButtonClick }) {
  const isElevatorHere = Object.values(elevatorsState).some(
    (e) => e.currentFloor === floor.num && !e.isMoving
  );

  const isUpRequested = pendingRequests.some((r) => r.type === 'up' && r.floor === floor.num);
  const isDownRequested = pendingRequests.some((r) => r.type === 'down' && r.floor === floor.num);

  return (
    <div className="controls">
      <p className="floor-label">{floor.label}</p>
      {floor.num < MAX_FLOOR && (
        <button
          className="btn btn-up"
          disabled={isElevatorHere}
          style={{ color: isUpRequested ? 'orange' : 'white' }}
          onClick={() => onCallButtonClick(floor.num, 'up')}
        >
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      )}
      {floor.num > 0 && (
        <button
          className="btn btn-down"
          disabled={isElevatorHere}
          style={{ color: isDownRequested ? 'orange' : 'white' }}
          onClick={() => onCallButtonClick(floor.num, 'down')}
        >
          <i className="fa-solid fa-arrow-down"></i>
        </button>
      )}
    </div>
  );
}

export default FloorControls;
