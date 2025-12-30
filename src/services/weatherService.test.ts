import { desc } from "framer-motion/client";
import { getWeatherData } from "./weatherService";
import { stat } from "fs";

global.fetch = jest.fn();

describe("weatherService", () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it("Should fetch weather data successfully", async () => {
    const mockResponse = {
      name: "Purbalingga",
      sys: {
        country: "ID",
      },
      main: {
        temp: 30,
        humidity: 80,
      },
      weather: [
        {
          description: "haze",
          icon: "50d",
          main: "Haze",
        },
      ],
      wind: { speed: 5 },
    };

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const data = await getWeatherData("Purbalingga");

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(data.name).toBe("Purbalingga");
    expect(data.main.temp).toBe(30);
  });

  it("Should handle city not found error", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
        ok: false,
        status: 404,
    })
  })
});
