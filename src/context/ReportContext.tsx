import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Report {
  id: string;
  reportNumber: string;
  passengerName: string;
  ticketNumber: string;
  flightCode: string;
  itemType: string;
  itemDescription: string;
  color: string;
  brand: string;
  lastSeenLocation: string;
  seatNumber: string;
  date: string;
  time: string;
  contactEmail: string;
  contactPhone: string;
  address?: string;
  status: 'searching' | 'found' | 'claimed';
  createdAt: Date;
  foundLocation?: string;
}

interface ReportContextType {
  reports: Report[];
  addReport: (report: Omit<Report, 'id' | 'reportNumber' | 'status' | 'createdAt'>) => string;
  getReport: (reportNumber: string) => Report | undefined;
  updateReportStatus: (reportNumber: string, status: Report['status'], foundLocation?: string) => void;
}

const ReportContext = createContext<ReportContextType | undefined>(undefined);

export const useReports = () => {
  const context = useContext(ReportContext);
  if (!context) {
    throw new Error('useReports must be used within a ReportProvider');
  }
  return context;
};

export const ReportProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [reports, setReports] = useState<Report[]>([]);

  const generateReportNumber = (): string => {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const count = reports.filter(r => r.reportNumber.startsWith(`LNF${dateStr}`)).length + 1;
    return `LNF${dateStr}-${count.toString().padStart(3, '0')}`;
  };

  const addReport = (reportData: Omit<Report, 'id' | 'reportNumber' | 'status' | 'createdAt'>): string => {
    const reportNumber = generateReportNumber();
    const newReport: Report = {
      ...reportData,
      id: Math.random().toString(36).substr(2, 9),
      reportNumber,
      status: 'searching',
      createdAt: new Date(),
    };
    
    setReports(prev => [...prev, newReport]);
    return reportNumber;
  };

  const getReport = (reportNumber: string): Report | undefined => {
    return reports.find(report => report.reportNumber === reportNumber);
  };

  const updateReportStatus = (reportNumber: string, status: Report['status'], foundLocation?: string) => {
    setReports(prev => prev.map(report => 
      report.reportNumber === reportNumber 
        ? { ...report, status, foundLocation }
        : report
    ));
  };

  return (
    <ReportContext.Provider value={{ reports, addReport, getReport, updateReportStatus }}>
      {children}
    </ReportContext.Provider>
  );
};