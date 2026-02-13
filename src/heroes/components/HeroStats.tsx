import { use } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart, Trophy, Users, Zap } from 'lucide-react'
import { HeroStatCard } from './HeroStatCard'
import { useSummary } from '../hooks/useSummary'
import { FavoriteHeroContext } from '../context/FavoriteHeroContext'

export const HeroStats = () => {

  const {data} = useSummary();
  const {favoriteCount} = use(FavoriteHeroContext)
  if ( !data){
    return <div>Loading</div>
  }
  
  return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Characters</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data?.totalHeroes}</div>
              <div className="flex gap-1 mt-2">
                <Badge variant="secondary" className="text-xs">
                  {data?.heroCount} Heroes
                </Badge>
                <Badge variant="destructive" className="text-xs">
                  {data?.villainCount} Villains
                </Badge>
              </div>
            </CardContent>
          </Card>

          <HeroStatCard 
            nombre='Favoritos' 
            icon={<Heart className="h-4 w-4 text-muted-foreground" />}>
                <div className="text-2xl font-bold text-red-600">{favoriteCount}</div>
                <p className="text-xs text-muted-foreground">{((favoriteCount/data.totalHeroes)*100).toFixed(2)}% of total</p>
            </HeroStatCard>
               
          <HeroStatCard nombre='Fuerte' icon={<Zap className="h-4 w-4 text-muted-foreground" />}>
						<div className="text-lg font-bold">{data?.strongestHero.alias}</div>
						<p className="text-xs text-muted-foreground">Fuerza: {data?.strongestHero.strength}</p>
					</HeroStatCard>

          <HeroStatCard nombre='Inteligente' icon={<Trophy className="h-4 w-4 text-muted-foreground" />}>
						<div className="text-lg font-bold">{data?.smartestHero.alias}</div>
						<p className="text-xs text-muted-foreground">Inteligencia: {data?.smartestHero.intelligence}</p>
					</HeroStatCard>

        </div>
  )
}
