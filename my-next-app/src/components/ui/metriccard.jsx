import React from 'react';
import { TrendingUp, TrendingDown, Info, Award, Clock, DollarSign, Activity } from 'lucide-react';

const icons = {
  quality: Award,
  time: Clock,
  cost: DollarSign,
  requests: Activity
};

const MetricCard = ({ title, value, unit, subText, trendIcon, color, IconKey, accentInfo }) => {
  const Icon = icons[IconKey];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-5 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2.5 bg-gradient-to-br from-${color}-500 to-${color}-600 rounded-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trendIcon === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
        {trendIcon === 'down-good' && <TrendingDown className="w-4 h-4 text-green-500" />}
        {trendIcon === 'info' && <Info className="w-4 h-4 text-slate-400" />}
      </div>
      <div className="text-3xl font-bold text-slate-900 mb-1">
        {value}{unit}
      </div>
      <div className="text-sm text-slate-600 font-medium">{title}</div>
      {accentInfo && (
        <div className={`mt-2 text-xs font-semibold ${trendIcon === 'up' || trendIcon === 'down-good' ? 'text-green-600' : 'text-slate-500'}`}>
          {accentInfo}
        </div>
      )}
    </div>
  );
};

export default MetricCard;