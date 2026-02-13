import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PropsWithChildren } from "react"

interface Props extends PropsWithChildren {
	nombre: string
	icon: React.ReactNode
}
export const HeroStatCard = ({nombre,icon,children} : Props) => {
  return (
    <>
        <Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">{nombre}</CardTitle>
						{icon}				
					</CardHeader>
					<CardContent>
							{children}
					</CardContent>
        </Card>
    </>
  )
}
