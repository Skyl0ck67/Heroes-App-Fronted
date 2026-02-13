import {
  NavigationMenuItem,
  NavigationMenuLink,
} from '@radix-ui/react-navigation-menu'

import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { Link, useLocation } from "react-router"
 


export const CustomNavigationMenu = () => {
  const {pathname} = useLocation()
  const isActive = (path:string) =>{
     return path==pathname
  }
  return (
    <NavigationMenu>
      <NavigationMenuList>

       <NavigationMenuItem>
        <NavigationMenuLink asChild className={cn(isActive('/')&& 'bg-slate-500','p-2 rounded-md')}>
          <Link to="/">Inicio</Link>
        </NavigationMenuLink>
       </NavigationMenuItem>

      <NavigationMenuItem>
        <NavigationMenuLink asChild className={cn(isActive('/serch')&& 'bg-slate-500','p-2 rounded-md')}>
          <Link to="/serch">Busqueda</Link>
        </NavigationMenuLink>
       </NavigationMenuItem>
      
      </NavigationMenuList>
    </NavigationMenu>
  )
}