let pendingRequests = [];
let _onStateChange = () => {};

export function initQueue(onStateChange) {
  _onStateChange = onStateChange;
}

export function resetQueue() {
  pendingRequests = [];
}

function _requestsMatchForRemoval(pendingReq, incomingReq) {
  if (pendingReq.type !== incomingReq.type || pendingReq.floor !== incomingReq.floor) {
    return false;
  }
  if (pendingReq.type === 'panel') {
    return pendingReq.elevator === incomingReq.elevator;
  }
  return true;
}

function isRequestInQueue(request) {
  return pendingRequests.some(
    (r) => r.type === request.type && r.floor === request.floor && r.elevator === request.elevator
  );
}

function addRequest(request) {
  if (!isRequestInQueue(request)) {
    pendingRequests.push(request);
    _onStateChange([...pendingRequests]);
  }
}

function removeRequest(request) {
  const initialLength = pendingRequests.length;
  pendingRequests = pendingRequests.filter((r) => !_requestsMatchForRemoval(r, request));

  if (pendingRequests.length < initialLength) {
    _onStateChange([...pendingRequests]);
  }
}

export { pendingRequests, addRequest, removeRequest, isRequestInQueue };
