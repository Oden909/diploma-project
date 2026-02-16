import React from 'react';
const StatsCard: React.FC<{ value: string | number; label: string }> = ({ value, label }) => (<div className="stat-card"><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>);
export default StatsCard;
