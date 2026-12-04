export const displayStatus = (status) => (
  ['RESOLVED', 'CLOSED'].includes(status) ? 'Resolved' : 'Pending'
);

