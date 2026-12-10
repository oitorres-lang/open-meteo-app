import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { WeatherService } from './weather';

describe('WeatherService', () => {
  let service: WeatherService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(WeatherService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should request current weather for the coordinates', () => {
    service.getCurrentWeather(-2.9001, -79.0059).subscribe();

    const request = httpTesting.expectOne(
      (req) =>
        req.url === 'https://api.open-meteo.com/v1/forecast' &&
        req.params.get('latitude') === '-2.9001' &&
        req.params.get('longitude') === '-79.0059',
    );
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('current')).toBe('temperature_2m,relative_humidity_2m,wind_speed_10m');
    request.flush({});
  });

  afterEach(() => {
    httpTesting.verify();
  });
});
