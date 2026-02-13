import { Outlet } from "react-router"

export const AdminLayout = () => {
  return (
    <>
    <div> 
      <p className="bg-indigo-500"><Outlet/></p>
    </div>
    </>
  )
}
