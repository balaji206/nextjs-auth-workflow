"use client";

const MainLayout = ({ navbar, sidebar, children, footer }) => (
  <div className="flex flex-col min-h-screen">
    {navbar}

    <div className="flex flex-1">
      {sidebar}
      <main className="flex-1 p-6 bg-gray-50">{children}</main>
    </div>

    {footer}
  </div>
);

export default MainLayout;
