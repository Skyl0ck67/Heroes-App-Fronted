import { Link } from "react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList } from "../ui/breadcrumb"


interface Breadcrumb{
  label: string;
  to: string;
}

interface Props {
  currentpage: string
  breadcrumbs: Breadcrumb[];
}

export const CustomBreadcrumbs = ({ breadcrumbs}: Props) => {
  return (
     <Breadcrumb className="my-5">
      <BreadcrumbList>
          {
            breadcrumbs.map(crumb => (
              <BreadcrumbItem key={crumb.to}>
                <BreadcrumbLink asChild>
                  <Link to={crumb.to}>{crumb.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            ))
          }
      </BreadcrumbList>
    </Breadcrumb>
  )
}
