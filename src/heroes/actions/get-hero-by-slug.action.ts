import { heroApi } from "../api/hero.api"
import type { Hero } from "../types/heroes.interface";

export const getHeroBySlug = async(idSlug:string) =>{
  const {data} = await heroApi.get<Hero>(`/${idSlug}`)
  return data;
}