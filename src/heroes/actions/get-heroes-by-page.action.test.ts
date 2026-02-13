import { beforeEach, describe, expect, test } from "vitest";
import { getHeroesByPageAction } from "./get-heroes-by-page.action";
import AxiosMockAdapter from "axios-mock-adapter"
import { heroApi } from "../api/hero.api";


const BASE_URL = import.meta.env.VITE_API_URL;
const heroApiMock = new AxiosMockAdapter(heroApi)

beforeEach(() =>{
  heroApiMock.reset();
  heroApiMock.resetHistory();
})

describe("getHeroesByPageAction", () =>{


  test("Should return default heroes", async() =>{
    heroApiMock.onGet('/').reply(200,{
      total: 10,
      pages: 2,
      heroes: [
        {
        image: '1.jpeg'
      },
        {
        image: '2.jpeg'
      }
      ]
    })
    const response = await getHeroesByPageAction(1)

    expect(response).toStrictEqual({
      total: 10,
      pages: 2,
      heroes: [
        { image: `${BASE_URL}/images/1.jpeg` },
        { image: `${BASE_URL}/images/2.jpeg` }
      ]
    })
  })

  test('Should return the correct heroes when page is not a number', async() =>{
    const responseObject = {
      total: 10,
      pages: 1,
      heroes: []
    }


    heroApiMock.onGet("/").reply(200,responseObject)
    await getHeroesByPageAction('abc' as unknown as number)
    const params = heroApiMock.history[0].params
    expect(params).toStrictEqual({ limit: 6, offset: 0, category: 'all' })
  })
  test('Should return the correct heroes when page is a string number', async() =>{
    const responseObject = {
      total: 10,
      pages: 1,
      heroes: []
    }


    heroApiMock.onGet("/").reply(200,responseObject)
    await getHeroesByPageAction('2' as unknown as number)
    const params = heroApiMock.history[0].params
    expect(params).toStrictEqual({ limit: 6, offset: 6, category: 'all' })

  })

})