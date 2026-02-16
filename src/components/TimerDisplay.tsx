import React from 'react';
import { formatTime } from '../utils/formatTime';
const TimerDisplay: React.FC<{ seconds: number }> = ({ seconds }) => (<div className="timer-display">{formatTime(seconds)}</div>);
export default TimerDisplay;
