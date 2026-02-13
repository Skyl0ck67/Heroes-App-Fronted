import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { SerchControls } from "./SerchControls";
import { AdvancedFilters } from "./AdvancedFilters";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { searchHeroesAction } from "@/heroes/actions/serch-hero.action";
import { HeroGrid } from "@/heroes/components/HeroGrid";

export const SerchPage = () => {
  const [serchParams] = useSearchParams();

  const name = serchParams.get("name") ?? undefined;
  const strength = serchParams.get("strength") ?? undefined;

  const { data = [] } = useQuery({
    queryKey: ["serch", { name, strength }],
    queryFn: () => searchHeroesAction({ name, strength }),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <>
      <CustomJumbotron
        title="Busqueda de tus superheroes"
        description="Busca a tus villanos y superheroes favoritos"
      />
      <CustomBreadcrumbs
        currentpage="Buscador"
        breadcrumbs={[{ label: "serch", to: "/serch" }]}
      />
      <HeroStats />
      <SerchControls />
      <AdvancedFilters />
      <HeroGrid heroes={data} />
    </>
  );
};
export default SerchPage;
