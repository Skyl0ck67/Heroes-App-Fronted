import { CustomNavigationMenu } from "@/components/custom/CustomNavigationMenu";
import { Outlet } from "react-router"

export const HeroesLayout = () => {
  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">  
        <CustomNavigationMenu/>
        <Outlet/>
      </div>
    </div>

    </>
    );
};
