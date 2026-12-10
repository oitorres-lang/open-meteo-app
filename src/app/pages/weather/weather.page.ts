import { CommonModule } from '@angular/common';
import type { OnInit} from '@angular/core';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonInput,
  IonRow,
  IonSpinner,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  locationOutline,
  searchOutline,
  speedometerOutline,
  thermometerOutline,
  waterOutline,
} from 'ionicons/icons';
import { timeout } from 'rxjs';

import type{
  PredefinedLocation,
  WeatherResponse,
} from '../../models/weather_models.ts';
import { WeatherService } from '../../services/weather';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.page.html',
  styleUrls: ['./weather.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonInput,
    IonButton,
    IonSpinner,
    IonText,
    IonBadge,
    IonIcon,
  ],
})
export class WeatherPage implements OnInit {
  private readonly weatherService = inject(WeatherService);
  private readonly cdr = inject(ChangeDetectorRef);

  predefinedLocations: PredefinedLocation[] = [
    { name: 'Cuenca', latitude: -2.9001, longitude: -79.0059 },
    { name: 'Quito', latitude: -0.1807, longitude: -78.4678 },
    { name: 'Guayaquil', latitude: -2.1709, longitude: -79.9224 },
    { name: 'Galápagos', latitude: -0.9538, longitude: -90.9656 },
  ];

  selectedLocationName = 'Cuenca';
  latitude: number | null = -2.9001;
  longitude: number | null = -79.0059;

  weatherData: WeatherResponse | null = null;
  isLoading = false;
  errorMessage = '';

  constructor() {
    addIcons({
      thermometerOutline,
      waterOutline,
      speedometerOutline,
      locationOutline,
      searchOutline,
    });
  }

  ngOnInit(): void {
    this.consultWeather();
  }

  selectPredefinedLocation(location: PredefinedLocation): void {
    this.selectedLocationName = location.name;
    this.latitude = location.latitude;
    this.longitude = location.longitude;
    this.consultWeather();
  }

  consultManualCoordinates(): void {
    this.selectedLocationName = 'Coordenadas personalizadas';
    this.consultWeather();
  }

  consultWeather(): void {
    if (
      this.latitude === null ||
      this.longitude === null ||
      this.latitude < -90 ||
      this.latitude > 90 ||
      this.longitude < -180 ||
      this.longitude > 180
    ) {
      this.errorMessage =
        'Ingresa coordenadas válidas (Latitud: -90 a 90, Longitud: -180 a 180).';
      this.cdr.detectChanges();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.weatherService
      .getCurrentWeather(this.latitude, this.longitude)
      .pipe(timeout(10000))
      .subscribe({
        next: (response) => {
          this.weatherData = response;
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error Open-Meteo:', err);
          this.weatherData = null;
          this.errorMessage =
            'Error al obtener la telemetría ambiental desde Open-Meteo.';
          this.isLoading = false;
          this.cdr.detectChanges();
        },
      });
  }
}