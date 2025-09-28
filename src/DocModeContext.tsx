import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';

type DocMode = 'dev' | 'business';

interface DocModeContextType {
    docMode: DocMode;
    setDocMode: (mode: DocMode) => void;
}

const DocModeContext = createContext<DocModeContextType | undefined>(undefined);

export const DocModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [docMode, setDocMode] = useState<DocMode>('dev');

    const value = useMemo(() => ({ docMode, setDocMode }), [docMode]);

    return (
        <DocModeContext.Provider value={value}>
            {children}
        </DocModeContext.Provider>
    );
};

export const useDocMode = () => {
    const context = useContext(DocModeContext);
    if (context === undefined) {
        throw new Error('useDocMode must be used within a DocModeProvider');
    }
    return context;
};