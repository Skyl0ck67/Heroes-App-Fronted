import { describe, expect, test } from "vitest";
import { heroApi } from "./hero.api";


const BASE_URL = import.meta.env.VITE_API_URL;

describe('HeroAPi', () =>{
  test('should be pointing to the server (testing)', ()=>{

    expect(heroApi).toBeDefined();
    expect(heroApi.defaults.baseURL).toBe(`${BASE_URL}/api/heroes`)

    heroApi.defaults.baseURL


  });
});