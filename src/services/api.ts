import axios from 'axios';
import { Automation, SimulationResult } from '../types/workflow';

// Use environment variable for production, fallback to /api for local dev
const API_BASE_URL = (import.meta.env?.VITE_API_URL as string) || '/api';

export const api = {
  async getAutomations(): Promise<Automation[]> {
    const response = await axios.get<Automation[]>(`${API_BASE_URL}/automations`);
    return response.data;
  },

  async simulateWorkflow(workflow: { nodes: any[]; edges: any[] }): Promise<SimulationResult> {
    const response = await axios.post<SimulationResult>(`${API_BASE_URL}/simulate`, workflow);
    return response.data;
  },
};

