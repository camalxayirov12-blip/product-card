import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ProductCardItem {
  id: number;
  title: string;
  category: string;
  description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  isLoading: boolean = true;
  showTimer: boolean = true;
  currentDateTime: string = '';
  clickCount: number = 0;
  liveText: string = '';

  selectedCategory: string = '';
  productTitle: string = '';

  readonly categories: string[] = ['Разработка', 'Дизайн', 'Маркетинг', 'Аналитика'];

  cards: ProductCardItem[] = [
    {
      id: 1,
      title: 'Веб-приложение',
      category: 'Разработка',
      description: 'Создание SPA-приложений на современном стеке Angular и TypeScript.'
    },
    {
      id: 2,
      title: 'UI/UX Макет',
      category: 'Дизайн',
      description: 'Проектирование удобных интерфейсов и дизайн-систем в Figma.'
    },
    {
      id: 3,
      title: 'Продуктовая аналитика',
      category: 'Аналитика',
      description: 'Сбор метрик, настройка событий и анализ поведения пользователей.'
    }
  ];

  private timerIntervalId: ReturnType<typeof setInterval> | null = null;
  private loadingTimeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.updateCurrentDateTime();
  }

  ngOnInit(): void {
    this.startLoadingSimulation();
    this.startClockTimer();
  }

  ngOnDestroy(): void {
    if (this.timerIntervalId !== null) {
      clearInterval(this.timerIntervalId);
    }
    if (this.loadingTimeoutId !== null) {
      clearTimeout(this.loadingTimeoutId);
    }
  }

  toggleHeaderWidget(): void {
    this.showTimer = !this.showTimer;
  }

  incrementCounter(): void {
    this.clickCount += 1;
  }

  decrementCounter(): void {
    if (this.clickCount > 0) {
      this.clickCount -= 1;
    }
  }

  isFormInvalid(): boolean {
    const isCategoryEmpty: boolean = this.selectedCategory.trim().length === 0;
    const isTitleEmpty: boolean = this.productTitle.trim().length === 0;
    return isCategoryEmpty || isTitleEmpty;
  }

  addCard(): void {
    if (this.isFormInvalid()) {
      return;
    }

    const newCard: ProductCardItem = {
      id: Date.now(),
      title: this.productTitle.trim(),
      category: this.selectedCategory,
      description: 'Новая карточка, добавленная через форму.'
    };

    this.cards = [...this.cards, newCard];
    this.selectedCategory = '';
    this.productTitle = '';
  }

  private startLoadingSimulation(): void {
    this.loadingTimeoutId = setTimeout((): void => {
      this.isLoading = false;
    }, 2000);
  }

  private startClockTimer(): void {
    this.timerIntervalId = setInterval((): void => {
      this.updateCurrentDateTime();
    }, 1000);
  }

  private updateCurrentDateTime(): void {
    const now: Date = new Date();
    this.currentDateTime = now.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }
}