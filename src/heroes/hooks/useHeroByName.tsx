import { useQuery } from "@tanstack/react-query"
import { getHeroBySlug } from "../actions/get-hero-by-slug.action"


export const useHeroByName = (idSlug:string) => {
  return useQuery({
  queryKey:['name',{idSlug}],
  queryFn: () => getHeroBySlug(idSlug),
  staleTime: 1000 * 60 * 5 // 5 minutos
}) 
}

