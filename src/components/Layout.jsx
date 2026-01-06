import React from 'react';
import EmergencyFooter from './EmergencyFooter';
import ThemeToggle from './ThemeToggle';

const Layout = ({ children }) => {
    return (
        <div className="layout-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <ThemeToggle />
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {children}
            </main>
            <EmergencyFooter />
        </div>
    );
};

export default Layout;
