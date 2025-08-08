import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface PortfolioData {
  profilePhoto?: string;
  educationImages?: { [key: string]: string };
  projectImages?: { [key: string]: string };
  certificateImages?: { [key: string]: string };
  achievementImages?: { [key: string]: string };
  customProjects?: any[];
  customCertificates?: any[];
}

interface DataContextType {
  data: PortfolioData;
  updateData: (newData: Partial<PortfolioData>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>({});

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('portfolioData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setData(parsedData);
      } catch (error) {
        console.error('Error parsing saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(data));
  }, [data]);

  const updateData = (newData: Partial<PortfolioData>) => {
    setData(prevData => ({
      ...prevData,
      ...newData
    }));
  };

  return (
    <DataContext.Provider value={{ data, updateData }}>
      {children}
    </DataContext.Provider>
  );
};