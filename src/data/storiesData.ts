import { DodoStory } from '../types';

export const DODO_STORIES: DodoStory[] = [
  {
    id: 'story-halal',
    title: '100% Халяль',
    previewImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
    badge: 'Сертификат',
    slides: [
      {
        id: 's-halal-1',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        headline: 'Гарантия Халяль в Душанбе',
        description: 'Вся мясная продукция (цыпленок, говядина, кебаб, пепперони) проходит строгую сертификацию Халяль. Мы используем только чистые, сертифицированные ингредиенты высочайшего качества.',
        buttonText: 'Смотреть меню',
        buttonAction: 'menu',
        tag: 'Сертифицировано',
      },
      {
        id: 's-halal-2',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        headline: 'Чистота и открытость',
        description: 'В наших пиццериях открытая кухня за стеклом. Каждый гость видит, как бережно готовят его заказ в перчатках и стерильных условиях.',
        buttonText: 'Включить веб-камеру кухни',
        buttonAction: 'webcam',
        tag: 'Papa Quality',
      },
    ],
  },
  {
    id: 'story-kitchen-live',
    title: 'Прямой эфир',
    previewImage: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80',
    badge: 'LIVE',
    slides: [
      {
        id: 's-live-1',
        image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
        headline: 'Смотрите, как пекут вашу пиццу!',
        description: 'Мы единственная сеть в Таджикистане с круглосуточной видеотрансляцией с кухни. Вы можете наблюдать за раскаткой теста и выпечкой прямо в приложении.',
        buttonText: 'Смотреть камеру онлайн',
        buttonAction: 'webcam',
        tag: 'Открытость',
      },
    ],
  },
  {
    id: 'story-half-half',
    title: '2 вкуса в 1',
    previewImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80',
    badge: 'NEW',
    slides: [
      {
        id: 's-half-1',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
        headline: 'Пицца из двух половин',
        description: 'Не можете договориться с другом или второй половинкой? Выберите две разные пиццы, и мы испечем их в одной большой коробке!',
        buttonText: 'Собрать свою пиццу',
        buttonAction: 'menu',
        tag: 'Конструктор',
      },
    ],
  },
  {
    id: 'story-dodo-coins',
    title: 'Папакоины 🪙',
    previewImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=400&q=80',
    badge: 'Кешбэк 5%',
    slides: [
      {
        id: 's-coins-1',
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
        headline: 'Получайте до 5% кешбэка',
        description: 'С каждого заказа начисляются Папакоины (1 коин = 1 сомони). Оплачивайте ими до 100% стоимости любимой пиццы, папастеров и десертов!',
        buttonText: 'Мой профиль и баланс',
        buttonAction: 'coins',
        tag: 'Программа лояльности',
      },
    ],
  },
  {
    id: 'story-combos',
    title: 'Выгодные комбо',
    previewImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
    badge: 'Скидка 25%',
    slides: [
      {
        id: 's-combo-1',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        headline: 'Экономьте до 25% на наборах',
        description: 'Комбо из 3 пицц, Папастер-сеты и детские боксы с коллекционными подарками. Вкусно и очень выгодно для компании!',
        buttonText: 'Выбрать комбо',
        buttonAction: 'combo',
        tag: 'Экономия',
      },
    ],
  },
];
