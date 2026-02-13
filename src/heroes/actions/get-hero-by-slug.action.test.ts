import { describe, expect, test } from "vitest";
import { getHeroBySlug } from "./get-hero-by-slug.action";
 
describe("getHeroAction", () => {
  test("should fetch hero data and return with complete image url", async () => {
   
    const data = await getHeroBySlug("bruce-wayne");
    expect(data.image).toContain('jpeg')
  });
 
  test("should throw an error if hero is not found", async() => {
    const idSlug = 'batman-2';
    await getHeroBySlug(idSlug).catch( error =>{
      expect(error).toBeDefined()
      expect(error.message).toBe("Request failed with status code 404")

    });
  });
});
 