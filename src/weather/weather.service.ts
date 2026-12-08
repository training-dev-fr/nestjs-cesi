import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

@Injectable()
export class WeatherService {
    constructor(private readonly httpService: HttpService){}

    async getWeather(latitude: number, longitude: number){
        const response = await this.httpService.axiosRef.get(
            '/forecast',
            {
                params: {
                    latitude,
                    longitude,
                    current: "temperature_2m,relative_humidity_2m,rain,weather_code"
                }
            }
        )

        return response.data;
    }
}
