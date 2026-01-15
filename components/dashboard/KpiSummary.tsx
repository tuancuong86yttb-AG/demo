
import React from 'react';
import Card, { CardContent } from '../ui/Card';
import { KPI } from '../../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ALL_KPIS } from '../../constants';

interface KpiSummaryProps {
  kpis: KPI[];
}

const getStatus = (plan: number, actual: number) => {
  if (plan === 0) return { percentage: 100, color: 'green', icon: TrendingUp };
  const percentage = (actual / plan) * 100;
  if (percentage >= 100) return { percentage, color: 'green', icon: TrendingUp };
  if (percentage >= 85) return { percentage, color: 'yellow', icon: Minus };
  return { percentage, color: 'red', icon: TrendingDown };
};

const KpiSummary: React.FC<KpiSummaryProps> = ({ kpis }) => {
  const summaryKpiDefs = ALL_KPIS.filter(def => def.isSummary);
  
  const summaryKpis = summaryKpiDefs.map(def => {
    return kpis.find(k => k.id === def.id);
  }).filter((kpi): kpi is KPI => !!kpi);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {summaryKpis.map(kpi => {
        const status = getStatus(kpi.plan, kpi.actual);
        const colorClasses = {
          green: 'text-green-600 bg-green-100',
          yellow: 'text-yellow-600 bg-yellow-100',
          red: 'text-red-600 bg-red-100'
        };

        return (
          <Card key={kpi.id}>
            <CardContent>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-text-secondary">{kpi.name}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {kpi.unit === 'đồng' ? `${(kpi.actual / 1_000_000_000).toFixed(2)} tỷ` : kpi.actual.toLocaleString('vi-VN')}
                  </p>
                   <p className="text-xs text-text-secondary mt-1">
                    Kế hoạch: {kpi.unit === 'đồng' ? `${(kpi.plan / 1_000_000_000).toFixed(2)} tỷ` : kpi.plan.toLocaleString('vi-VN')}
                  </p>
                </div>
                <div className={`flex items-center space-x-1 p-2 rounded-full ${colorClasses[status.color]}`}>
                  <status.icon className="w-4 h-4" />
                  <span className="font-semibold text-sm">{status.percentage.toFixed(1)}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default KpiSummary;
