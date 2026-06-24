import React from 'react';
import MyNavBar from '../components/navbar.jsx';
import MyLeg from '../components/footer.jsx';

function Layout({ children }) {
  return (
    <div className="app">
      <MyNavBar />
      <main>
        {children}
      </main>
      <MyLeg />
    </div>
  );
}

export default Layout;
