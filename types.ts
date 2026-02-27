
export type DivisionType = 'Flora' | 'Fauna' | 'Climate';
export type NodeStatus = 'nominal' | 'warning' | 'critical';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface BaseNode {
  id: string;
  name: string;
  status: NodeStatus;
}

export interface Subsection extends BaseNode {
  value: string;
  unit: string;
}

export interface Section extends BaseNode {
  subsections: Subsection[];
}

export interface Branch extends BaseNode {
  sections: Section[];
}

export interface FactoryDivision {
  type: DivisionType;
  branches: Branch[];
}

export interface Factory extends BaseNode {
  divisions: FactoryDivision[];
}

export interface EcoMetrics {
  livePower: number;
  peakLoad: number;
  totalCO2: number;
  totalConsumption: number;
}

export interface EnergyInsight {
  title: string;
  description: string;
  urgency: 'low' | 'medium' | 'high';
  recommendation: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface SubsystemMetric {
  label: string;
  value: string;
  status: NodeStatus;
}

export interface SubsystemAsset {
  id: string;
  name: string;
  category: string;
  metrics: SubsystemMetric[];
}
