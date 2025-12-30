export interface WeatherData {
    name: string
    sys: {
        country: string
    }
    main: {
        temp: number
        humidity: number
        feels_like: number
    }
    weather: {
        description: string
        icon: string
        main: string
    } []
    wind: {
        speed: number
    }
    visibility: number;
}