
export interface ServiceRequest {
  name: string;
  phone: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear: string;
  problemDescription: string;
}

export interface AIDiagnosisResult {
  possibleCauses: string[];
  severity: 'Baixa' | 'Média' | 'Alta';
  estimatedComplexity: string;
  advice: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface InternalServiceRecord extends ServiceRequest {
  id: string;
  entryDate: string;
  exitDate?: string;
  budgetAmount: number;
  partsCost: number;
  paymentStatus: 'Pendente' | 'Pago';
  status: 'Aguardando' | 'Em Reparo' | 'Finalizado';
}
