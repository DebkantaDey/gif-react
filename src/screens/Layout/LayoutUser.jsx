import { Outlet, useLocation, matchPath } from 'react-router-dom';
import HeaderUser from "../../components/Global/HeaderUser";
const Dashboard = ({children}) => {


  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Navigation */}
      <HeaderUser />
      <Outlet />

    </div>
  );
};

export default Dashboard;
