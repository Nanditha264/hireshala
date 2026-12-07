/* eslint-disable react-refresh/only-export-components */
export const MockDashboardCard = ({ title, subtitle, children }) => (
  <div data-testid="dashboard-card">
    <h3>{title}</h3>
    {subtitle && <p>{subtitle}</p>}
    {children}
  </div>
);

export const withMockCard = (actual) => ({
  ...actual,
  DashboardCard: MockDashboardCard,
});