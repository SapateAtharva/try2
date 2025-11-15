
import React from 'react';
import { ChartPieIcon } from './icons';
import Button from './ui/button';

interface HeaderProps {
    isLoading: boolean;
    isNavVisible: boolean;
    currentPage: 'dashboard' | 'strategy' | 'generateReport';
    onNavClick: (page: 'dashboard' | 'strategy' | 'generateReport') => void;
    onNewAssessment: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoading, isNavVisible, currentPage, onNavClick, onNewAssessment }) => {
    const navItemClasses = "px-3 py-1 rounded-md text-sm font-medium transition-colors";
    const activeClasses = "bg-primary text-primary-foreground";
    const inactiveClasses = "text-muted-foreground hover:bg-muted";

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-4 sm:px-6">
             <div className="flex items-center gap-4">
                <a href="#" className="flex items-center gap-2 font-semibold text-foreground">
                    <ChartPieIcon className="h-7 w-7 text-primary" />
                    <span className="text-xl hidden sm:inline-block">Impact Assessment</span>
                </a>
             </div>
             <div className="flex items-center gap-4">
                {isNavVisible && (
                    <nav className="flex items-center gap-2">
                            <button 
                                onClick={() => onNavClick('dashboard')}
                                className={`${navItemClasses} ${currentPage === 'dashboard' ? activeClasses : inactiveClasses}`}
                            >
                                Dashboard
                            </button>
                            <button 
                                onClick={() => onNavClick('strategy')}
                                className={`${navItemClasses} ${currentPage === 'strategy' ? activeClasses : inactiveClasses}`}
                            >
                                Strategic Analysis
                            </button>
                            <button 
                                onClick={() => onNavClick('generateReport')}
                                className={`${navItemClasses} ${currentPage === 'generateReport' ? activeClasses : inactiveClasses}`}
                            >
                                Generate Report
                            </button>
                    </nav>
                )}
                
                { (isNavVisible || isLoading) && (
                     <div className="flex items-center gap-4">
                        {isNavVisible && !isLoading && <div className="h-6 w-px bg-border" />}
                        <Button
                            onClick={onNewAssessment}
                            variant="outline"
                            size="sm"
                        >
                            New Assessment
                        </Button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;