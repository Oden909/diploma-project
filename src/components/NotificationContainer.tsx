import React from 'react';
interface N { id: number; message: string; type: string; }
const NotificationContainer: React.FC<{ notifications: N[] }> = ({ notifications }) => (
  <div className="notification-container">{notifications.map(n => (<div key={n.id} className={`notification notification-${n.type}`}>{n.message}</div>))}</div>
);
export default NotificationContainer;
