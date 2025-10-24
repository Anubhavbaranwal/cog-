'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { apiService, AVAILABLE_COLORS } from '../../services/apiService';
import DashboardHeader from '../../components/Header/Header';
import DashboardToolbar from '../../components/dashboard/DashboardToolbar';
import MetricCard from '../../components/ui/MetricCard';
import SystemAlerts from '../../components/dashboard/SystemAlert';
import ModelSelector from '../../components/dashboard/ModelSelector';
import CategoryRadarChart from '../../components/charts/CategoryRadarChart';
import PerformanceAreaChart from '../../components/charts/PerformanceAreaChart';
import ModelComparisonTable from '../../components/comparison/ModelComparisonTable';
import CostAnalysisPanel from '../../components/analytics/CostAnalysisPanel';
import ModelPerformanceCards from '../../components/analytics/ModelPerformanceCards';
import ModelManagerCard from '../../components/modals/ModalManagerCard';
import AddModelModal from '../../components/modals/AddModelModal';

const UnifiedDashboard = () => {
  const [models, setModels] = useState({});
  const [targetModels, setTargetModels] = useState({});
  const [performanceMetrics, setPerformanceMetrics] = useState({});
  const [categoryData, setCategoryData] = useState([]);
  const [timeSeriesData, setTimeSeriesData] = useState([]);
  const [costAnalysis, setCostAnalysis] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState({
    dataset: 'all',
    tone: 'all',
    length: 'all'
  });
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('30d');
  
  const [newModel, setNewModel] = useState({
    name: '',
    color: AVAILABLE_COLORS[4],
    key: '',
    costPerToken: 0.0001,
    baseTokens: 1000,
    vendor: '',
    version: ''
  });

  const timeRangeToDays = (range) => {
    if (range === '7d') return 7;
    if (range === '30d') return 30;
    if (range === '90d') return 90;
    return 30; // Default
  };

  const refreshMetrics = async (modelsData = models) => {
    try {
      const days = timeRangeToDays(timeRange);
      const [metrics, categories, timeSeries, costs] = await Promise.all([
        apiService.getPerformanceMetrics(modelsData, filters),
        apiService.getCategoryPerformance(modelsData),
        apiService.getTimeSeriesData(modelsData, days),
        apiService.getCostAnalysis(modelsData)
      ]);

      const alertsData = await apiService.getAlerts(modelsData, metrics);
      
      setPerformanceMetrics(metrics);
      setCategoryData(categories);
      setTimeSeriesData(timeSeries);
      setCostAnalysis(costs);
      setAlerts(alertsData);
    } catch (error) {
      console.error('Error refreshing metrics:', error);
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const modelsData = await apiService.getModels();
      setModels(modelsData);
      
      const initialTargets = Object.keys(modelsData).reduce((acc, key) => ({ 
        ...acc, 
        [key]: true 
      }), {});
      setTargetModels(initialTargets);
      
      await refreshMetrics(modelsData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    if (Object.keys(models).length > 0) {
      refreshMetrics();
    }
  }, [filters, timeRange, models]); 

  const updateTargetModel = (key) => {
    setTargetModels(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const updateFilter = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const handleAddModel = async () => {
    if (newModel.name.trim() && newModel.key.trim()) {
      const modelKey = newModel.key.toLowerCase().replace(/\s+/g, '-');
      const newModelData = {
        name: newModel.name.trim(),
        color: newModel.color,
        enabled: true,
        costPerToken: newModel.costPerToken,
        baseTokens: newModel.baseTokens,
        vendor: newModel.vendor.trim(),
        version: newModel.version.trim(),
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      
      const updatedModels = { ...models, [modelKey]: newModelData };
      setModels(updatedModels);
      setTargetModels(prev => ({ ...prev, [modelKey]: true }));
      
      await refreshMetrics(updatedModels);
      
      setNewModel({
        name: '',
        color: AVAILABLE_COLORS[4],
        key: '',
        costPerToken: 0.0001,
        baseTokens: 1000,
        vendor: '',
        version: ''
      });
      setShowAddModal(false);
    }
  };

  const handleRemoveModel = async (key) => {
    const updatedModels = { ...models };
    delete updatedModels[key];
    setModels(updatedModels);
    
    const updatedTargets = { ...targetModels };
    delete updatedTargets[key];
    setTargetModels(updatedTargets);
    
    await refreshMetrics(updatedModels);
  };

  const aggregateStats = useMemo(() => {
    const activeMetrics = Object.entries(performanceMetrics)
      .filter(([key]) => targetModels[key])
      .map(([_, metric]) => metric);
    
    if (activeMetrics.length === 0) return null;
    
    const avgQuality = activeMetrics.reduce((sum, m) => sum + m.qualityScore, 0) / activeMetrics.length;
    const avgResponseTime = activeMetrics.reduce((sum, m) => sum + m.responseTime, 0) / activeMetrics.length;
    const totalRequests = activeMetrics.reduce((sum, m) => sum + m.requestCount, 0);
    const avgSuccessRate = activeMetrics.reduce((sum, m) => sum + m.successRate, 0) / activeMetrics.length;
    
    return { avgQuality, avgResponseTime, totalRequests, avgSuccessRate };
  }, [performanceMetrics, targetModels]);

  const totalCost = useMemo(() => {
    return Object.entries(costAnalysis)
      .filter(([key]) => targetModels[key])
      .reduce((sum, [_, cost]) => sum + cost.dailyCost, 0);
  }, [costAnalysis, targetModels]);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading dashboard...if it takes too long, please refresh the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 min-h-screen">
      
      <DashboardHeader 
        models={models} 
        targetModels={targetModels} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        setShowAddModal={setShowAddModal} 
      />

      <DashboardToolbar 
        aggregateStats={aggregateStats} 
        timeRange={timeRange} 
        setTimeRange={setTimeRange} 
        refreshMetrics={refreshMetrics}
      />

      <div className="p-6 max-w-[1600px] mx-auto">
        
        {activeTab === 'overview' && aggregateStats && (
          <div className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Avg Quality Score"
                value={(aggregateStats.avgQuality * 100).toFixed(1)}
                unit="%"
                accentInfo="+3.2% from last week"
                trendIcon="up"
                color="blue"
                IconKey="quality"
              />
              <MetricCard
                title="Avg Response Time"
                value={aggregateStats.avgResponseTime.toFixed(2)}
                unit="s"
                accentInfo="-8.4% improvement"
                trendIcon="down-good"
                color="purple"
                IconKey="time"
              />
              <MetricCard
                title="Daily Cost"
                value={totalCost.toFixed(2)}
                unit=""
                accentInfo={`~$${(totalCost * 30).toFixed(2)}/month`}
                trendIcon="info"
                color="emerald"
                IconKey="cost"
              />
              <MetricCard
                title="Total Requests"
                value={(aggregateStats.totalRequests / 1000).toFixed(1)}
                unit="K"
                accentInfo={`${aggregateStats.avgSuccessRate.toFixed(1)}% success rate`}
                trendIcon="up"
                color="orange"
                IconKey="requests"
              />
            </div>

            <SystemAlerts alerts={alerts} models={models} />
            
            <ModelSelector 
              models={models} 
              targetModels={targetModels} 
              updateTargetModel={updateTargetModel} 
              handleRemoveModel={handleRemoveModel}
              filters={filters}
              updateFilter={updateFilter}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryRadarChart 
                data={categoryData} 
                models={models} 
                targetModels={targetModels} 
              />
              <PerformanceAreaChart 
                data={timeSeriesData} 
                models={models} 
                targetModels={targetModels} 
              />
            </div>

            <ModelComparisonTable 
              models={models} 
              performanceMetrics={performanceMetrics} 
              costAnalysis={costAnalysis}
              targetModels={targetModels}
            />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-900">Advanced Analytics</h1>
            <p className="text-slate-600 mt-1">Deep dive into model performance metrics and cost efficiency.</p>
            
            <CostAnalysisPanel 
              models={models} 
              costAnalysis={costAnalysis} 
              targetModels={targetModels} 
              performanceMetrics={performanceMetrics} 
            />

            <ModelPerformanceCards
              models={models}
              performanceMetrics={performanceMetrics}
              targetModels={targetModels}
            />
          </div>
        )}

        {activeTab === 'models' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Model Management</h1>
                <p className="text-slate-600 mt-1">Configure and manage your AI models</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                Add New Model
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(models).map(([key, model]) => (
                <ModelManagerCard 
                  key={key}
                  modelKey={key}
                  model={model}
                  targetModels={targetModels}
                  updateTargetModel={updateTargetModel}
                  handleRemoveModel={handleRemoveModel}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <AddModelModal
        showAddModal={showAddModal}
        setShowAddModal={setShowAddModal}
        newModel={newModel}
        setNewModel={setNewModel}
        handleAddModel={handleAddModel}
      />
    </div>
  );
};

export default UnifiedDashboard;