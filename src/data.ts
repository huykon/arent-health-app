import { faker } from "@faker-js/faker"

export const graphOptions = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
      position: 'top' as const,
    },
    title: {
      display: false,
      text: 'Chart.js Line Chart',
    },
  },
}

export const graphLabels = [
  '6月',
  '7月',
  '8月',
  '9月',
  '10月',
  '11月',
  '12月',
  '1月',
  '2月',
  '3月',
  '4月',
  '5月',
]

export const graphData = {
  labels: graphLabels,
  datasets: [
    {
      label: 'Dataset 1',
      data: graphLabels.map(() => faker.number.int({ min: -1000, max: 1000 })),
      borderColor: '#FFCC21',
      backgroundColor: '#FFCC21',
    },
    {
      label: 'Dataset 2',
      data: graphLabels.map(() => faker.number.int({ min: -1000, max: 1000 })),
      borderColor: '#8FE9D0',
      backgroundColor: '#8FE9D0',
    },
  ],
}


export const dataMeals = [
  {
    id: 1,
    type: 1,
    name: "05.21.Morning",
    image: "/images/m01.jpg",
  },
  {
    id: 2,
    type: 2,
    name: "05.21.Lunch",
    image: "/images/l03.jpg",
  },
  {
    id: 3,
    type: 3,
    name: "05.21.Dinner",
    image: "/images/d01.jpg",
  },
  {
    id: 4,
    type: 4,
    name: "05.21.Snack",
    image: "/images/l01.jpg",
  },
  {
    id: 5,
    type: 1,
    name: "05.21.Morning",
    image: "/images/m01.jpg",
  },
  {
    id: 6,
    type: 2,
    name: "05.21.Lunch",
    image: "/images/l02.jpg",
  },
  {
    id: 7,
    type: 4,
    name: "05.21.Snack",
    image: "/images/d02.jpg",
  },
  {
    id: 8,
    type: 3,
    name: "05.21.Dinner",
    image: "/images/s01.jpg",
  },
  {
    id: 9,
    type: 1,
    name: "05.21.Morning",
    image: "/images/m03.jpg",
  },
  {
    id: 10,
    type: 2,
    name: "05.21.Lunch",
    image: "/images/m02.jpg",
  },
];

export const dataExperiences = [
  {
    id: 1,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
  {
    id: 2,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
  {
    id: 3,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
  {
    id: 4,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
  {
    id: 5,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
  {
    id: 6,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
  {
    id: 7,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
  {
    id: 8,
    title: '家事全般（立位・軽い）',
    kcal: '26kcal',
    time: '10 min',
  },
]

export const dataDiaries = [
  {
    id: 1,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 2,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 3,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 4,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 5,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 6,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 7,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 8,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 9,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
  {
    id: 10,
    date: '2021.05.21 23:25',
    description: `私の日記の記録が一部表示されます。
テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…`,
  },
];

export const recommendHeadData = [
  {
    id: 1,
    title: "RECOMMENDED COLUMN",
    note: "オススメ",
  },
  {
    id: 2,
    title: "RECOMMENDED DIET",
    note: "ダイエット",
  },
  {
    id: 3,
    title: "RECOMMENDED BEAUTY",
    note: "美容",
  },
  {
    id: 4,
    title: "RECOMMENDED HEALTH",
    note: "健康",
  },
];

export const recommendListData = [
  {
    id: 1,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-1.jpg",
  },
  {
    id: 2,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-2.jpg",
  },
  {
    id: 3,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-3.jpg",
  },
  {
    id: 4,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-4.jpg",
  },
  {
    id: 5,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-5.jpg",
  },
  {
    id: 6,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-6.jpg",
  },
  {
    id: 7,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-7.jpg",
  },
  {
    id: 8,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-8.jpg",
  },
  {
    id: 9,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-4.jpg",
  },
  {
    id: 10,
    title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
    description: "#魚料理 #和食 #DHA",
    time: "2021.05.17   23:25",
    image: "/images/column-2.jpg",
  },
];