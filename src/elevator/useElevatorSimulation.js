import { useReducer, useRef, useEffect, useCallback, useMemo } from 'react';
import { elevatorConfigs } from './config.js';
import { Elevator } from './Elevator.js';
import { pendingRequests, initQueue, resetQueue, addRequest } from './requestQueue.js';
import { processAllPendingRequests } from './requestProcessor.js';

function buildInitialState() {
  const elevators = {};
  elevatorConfigs.forEach((c) => {
    elevators[c.id] = { currentFloor: 0, direction: null, justArrivedFloor: null, isMoving: false };
  });
  return { pendingRequests: [], elevators };
}

function reducer(state, action) {
  if (action.type === 'SYNC') {
    return { pendingRequests: action.pendingRequests, elevators: action.elevators };
  }
  return state;
}

function snapshotElevators(instances) {
  const result = {};
  instances.forEach((e) => {
    result[e.id] = {
      currentFloor: e.currentFloor,
      direction: e.direction,
      justArrivedFloor: e.justArrivedFloor,
      isMoving: e.isMoving,
    };
  });
  return result;
}

export function useElevatorSimulation() {
  const [state, dispatch] = useReducer(reducer, null, buildInitialState);
  const instancesRef = useRef(null);
  const carRefs = useRef({});

  // Stable callbacks — created once, never change, safe to read during render
  const carRefCallbacks = useMemo(
    () => Object.fromEntries(
      elevatorConfigs.map((c) => [c.id, (el) => { carRefs.current[c.id] = el; }])
    ),
    [] // elevatorConfigs is a module constant; carRefs is a stable ref object
  );

  // Reads current state from the simulation modules and syncs to React
  const syncAll = useCallback(() => {
    if (!instancesRef.current) return;
    dispatch({
      type: 'SYNC',
      pendingRequests: [...pendingRequests],
      elevators: snapshotElevators(instancesRef.current),
    });
  }, []);

  useEffect(() => {
    // Wire queue change notification
    initQueue(syncAll);

    // Create elevator instances and wire callbacks
    const instances = elevatorConfigs.map((config) => {
      const elevator = new Elevator(config.id);
      elevator.setCallbacks({
        onFloorChange: syncAll,
        onButtonStateChange: syncAll,
        onArrival: () => {
          const audio = new Audio('/sounds/elevator-arrival.wav');
          audio.play().catch(() => {});
        },
        onIdle: processAllPendingRequests,
      });
      return elevator;
    });

    instancesRef.current = instances;

    // Wire DOM elements (carRefs are populated before useEffect by React's commit phase)
    instances.forEach((elevator) => {
      elevator.element = carRefs.current[elevator.id] ?? null;
    });

    syncAll();

    return () => {
      instances.forEach((elevator) => elevator.cancelAll());
      Elevator.instances = [];
      instancesRef.current = null;
      resetQueue();
    };
  }, [syncAll]);

  const handlePanelButtonClick = useCallback((floor, elevatorId) => {
    addRequest({ type: 'panel', floor, elevator: elevatorId });
    processAllPendingRequests();
  }, []);

  const handleCallButtonClick = useCallback((floor, type) => {
    if (!instancesRef.current) return;
    const elevatorOnFloor = instancesRef.current.some((e) => e.currentFloor === floor && !e.isMoving);
    if (elevatorOnFloor) return;
    addRequest({ type, floor });
    processAllPendingRequests();
  }, []);

  return {
    state,
    carRefCallbacks,
    handlePanelButtonClick,
    handleCallButtonClick,
  };
}
