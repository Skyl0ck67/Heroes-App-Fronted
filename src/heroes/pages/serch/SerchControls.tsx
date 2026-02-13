import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Filter, Grid, Plus, Search, SortAsc } from "lucide-react";
import React, { useRef } from "react";
import { useSearchParams } from "react-router";

export const SerchControls = () => {
  const [serchParams, setSearchParams] = useSearchParams();

  const acordionState = serchParams.get("acordion") ?? "";

  const setQueryParameters = (name: string, value: string) => {
    setSearchParams((prev) => {
      prev.set(name, value);
      return prev;
    });
  };

  const inputRef = useRef<HTMLInputElement>(null);
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      const value = inputRef.current?.value ?? "";
      setQueryParameters("name", value);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 mb-8">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <Input
          ref={inputRef}
          placeholder="Search heroes, villains, powers, teams..."
          className="bg-white pl-12 h-12 text-lg"
          onKeyDown={handleKeyDown}
          defaultValue={serchParams.get("name") ?? ""}
        />
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          className="h-12"
          onClick={() => {
            if (acordionState === "") {
              setQueryParameters("acordion", "filter");
              return;
            }
            setQueryParameters("acordion", "");
          }}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
        <Button variant="outline" className="h-12">
          <SortAsc className="h-4 w-4 mr-2" />
          Sort by Name
        </Button>

        <Button variant="outline" className="h-12">
          <Grid className="h-4 w-4" />
        </Button>

        <Button className="h-12">
          <Plus className="h-4 w-4 mr-2" />
          Add Character
        </Button>
      </div>
    </div>
  );
};
