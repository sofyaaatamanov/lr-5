import { ButtonComponent } from '../../components/button/index.js';

// Титульная страница с названием бренда; кнопка «Домой» ведёт сюда
export class HomePage {
  constructor(parent, navigate) {
    this.parent = parent;
    this.navigate = navigate;
  }

  render() {
    this.parent.innerHTML = `
      <section class="s-hero">
        <p class="s-hero-top">Косметика · Парфюмерия · Уход</p>
        <h1 class="s-hero-logo">Золотое яблоко</h1>
        <p class="s-hero-sub">Каталог косметики</p>
        <div id="hero-btn"></div>
        <p class="s-hero-bottom">Лабораторная работа №5</p>
      </section>`;
    new ButtonComponent(document.getElementById('hero-btn')).render(
      { id: 'to-catalog', text: 'Смотреть каталог' },
      () => this.navigate('/catalog'));
  }
}
