import { heroApi } from "../api/hero.api"
import type { SummaryResponse } from "../types/summary.respose"

export const getSummaryAction = async() =>{
  const {data} = await heroApi.get<SummaryResponse>("/summary")
  return data;
}