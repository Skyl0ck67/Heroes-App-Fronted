import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { HeroGrid } from "@/heroes/components/HeroGrid";
import { use, useMemo } from "react";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { useSearchParams } from "react-router";
import { useSummary } from "@/heroes/hooks/useSummary";
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero";
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext";

export const HomePage = () => {
  const [serchParams, setSerchParam] = useSearchParams();
  const { favoriteCount, favorites } = use(FavoriteHeroContext);

  const activeTab = serchParams.get("tab") ?? "all"; //Query parameters
  const page = serchParams.get("pages") ?? "1";
  const limit = serchParams.get("limit") ?? "6";
  const category = serchParams.get("category") ?? "all";

  const selectedTab = useMemo(() => {
    const validTabs = ["all", "favorites", "heroes", "villains"];
    return validTabs.includes(activeTab) ? activeTab : "all";
  }, [activeTab]);

  const { data: heroResponse } = usePaginatedHero(page, limit, category);

  const { data: summary } = useSummary();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <CustomJumbotron
          title="Universo de Superheroes"
          description="Descubre, explora, y administra tus superheores y villanos favoritos"
        />
        <CustomBreadcrumbs
          currentpage="/"
          breadcrumbs={[{ label: "Home", to: "/" }]}
        />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger
              value="all"
              onClick={() =>
                setSerchParam((prev) => {
                  prev.set("tab", "all");
                  prev.set("category", "all");
                  prev.set("pages", "1");
                  return prev;
                })
              }
            >
              All Characters {summary?.totalHeroes}
            </TabsTrigger>

            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2"
              onClick={() =>
                setSerchParam((prev) => {
                  prev.set("tab", "favorites");
                  return prev;
                })
              }
            >
              Favorites {favoriteCount}{" "}
            </TabsTrigger>

            <TabsTrigger
              value="heroes"
              onClick={() =>
                setSerchParam((prev) => {
                  prev.set("tab", "heroes");
                  prev.set("category", "hero");
                  prev.set("pages", "1");
                  return prev;
                })
              }
            >
              Heroes {summary?.heroCount}
            </TabsTrigger>

            <TabsTrigger
              value="villains"
              onClick={() =>
                setSerchParam((prev) => {
                  prev.set("tab", "villains");
                  prev.set("category", "villain");
                  prev.set("pages", "1");
                  return prev;
                })
              }
            >
              Villains {summary?.villainCount}
            </TabsTrigger>
          </TabsList>
          <TabsContent value={"all"}>
            <HeroGrid heroes={heroResponse?.heroes ?? []} />
          </TabsContent>

          <TabsContent value={"favorites"}>
            <HeroGrid heroes={favorites} />
          </TabsContent>

          <TabsContent value={"heroes"}>
            <HeroGrid heroes={heroResponse?.heroes ?? []} />
          </TabsContent>

          <TabsContent value={"villains"}>
            <HeroGrid heroes={heroResponse?.heroes ?? []} />
          </TabsContent>
        </Tabs>

        {/* Pagination */}

        {selectedTab !== "favorites" && (
          <CustomPagination totalpages={heroResponse?.pages ?? 2} />
        )}
      </div>
    </div>
  );
};
