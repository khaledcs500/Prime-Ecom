import type { Product, Category } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'MEN',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=400&fit=crop',
    slug: 'men'
  },
  {
    id: '2',
    name: 'WOMEN',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=400&fit=crop',
    slug: 'women'
  },
  {
    id: '3',
    name: 'KIDS',
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400&h=400&fit=crop',
    slug: 'kids'
  },
  {
    id: '4',
    name: 'SPORT',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop',
    slug: 'sport'
  },
  {
    id: '5',
    name: 'ELECTRONICS',
    image: 'https://media.istockphoto.com/id/480651173/photo/man-with-hi-tech-circuit-theme.jpg?s=612x612&w=0&k=20&c=T6edxqT6H_m6saz8kqozStwTqULxmBRTQl3PjmTpJUY=',
    slug: 'electronics'
  },
  {
    id: '6',
    name: 'SHOES',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    slug: 'shoes'
  }
];

export const menProducts: Product[] = [
  {
    id: 'm1',
    name: 'Casual T-Shirt 2',
    price: 56.00,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop',
    category: 'men',
    stock: 3
  },
  {
    id: 'm2',
    name: 'Casual T-Shirt 4',
    price: 30.00,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',
    category: 'men',
    stock: 3
  },
  {
    id: 'm3',
    name: 'Casual T-Shirt 5',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=500&fit=crop',
    category: 'men',
    stock: 3
  },
  {
    id: 'm4',
    name: 'Casual T-Shirt 6',
    price: 19.00,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop',
    category: 'men',
    stock: 5
  },
  {
    id: 'm5',
    name: 'Casual T-Shirt 3',
    price: 80.00,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
    category: 'men',
    stock: 5
  },
  {
    id: 'm6',
    name: 'Casual T-Shirt 7',
    price: 1000.00,
    originalPrice: 1000.00,
    discount: 85,
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&h=500&fit=crop',
    category: 'men',
    stock: 6
  },
  {
    id: 'm7',
    name: 'Casual T-Shirt 8',
    price: 90.00,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop',
    category: 'men',
    stock: 8
  },
  {
    id: 'm8',
    name: 'Casual T-Shirt',
    price: 88.00,
    originalPrice: 80.00,
    discount: 60,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    category: 'men',
    stock: 4
  }
];

export const womenProducts: Product[] = [
  {
    id: 'w1',
    name: 'women',
    price: 151.00,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop',
    category: 'women',
    stock: 4
  },
  {
    id: 'w2',
    name: 'women 2',
    price: 54.00,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop',
    category: 'women',
    stock: 2
  },
  {
    id: 'w3',
    name: 'women 3',
    price: 40.00,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop',
    category: 'women',
    stock: 6
  },
  {
    id: 'w4',
    name: 'women 4',
    price: 23.00,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop',
    category: 'women',
    stock: 8
  },
  {
    id: 'w5',
    name: 'women 5',
    price: 32.00,
    image: 'https://s.alicdn.com/@sc04/kf/He72638ee4abe43ed938c7003560f47c0x/Spring-Summer-Fashion-With-Belt-Puff-Sleeve-Elegant-V-neck-Simple-Daily-Pleated-Official-Large-Swing-Slim-Lady-Dresses-for-Women.jpg',
    category: 'women',
    stock: 1
  },
  {
    id: 'w6',
    name: 'women 6',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
    category: 'women',
    stock: 6
  },
  {
    id: 'w7',
    name: 'women 7',
    price: 67.00,
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop',
    category: 'women',
    stock: 4
  },
  {
    id: 'w8',
    name: 'women 8',
    price: 19.00,
    image: 'https://static.cilory.com/799851-thickbox_default/women-casual-printed-midi-dress.jpg.webp',
    category: 'women',
    stock: 10
  }
];

export const kidsProducts: Product[] = [
  {
    id: 'k1',
    name: 'T-Shirt',
    price: 30.00,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 3
  },
  {
    id: 'k2',
    name: 'T-Shirt 2',
    price: 33.00,
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 5
  },
  {
    id: 'k3',
    name: 'T-Shirt 3',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 7
  },
  {
    id: 'k4',
    name: 'T-Shirt 4',
    price: 22.00,
    image: 'data:image/jpeg;base64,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',
    category: 'kids',
    stock: 2
  },
  {
    id: 'k5',
    name: 'T-Shirt 5',
    price: 45.00,
    image: 'data:image/jpeg;base64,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',
    category: 'kids',
    stock: 3
  },
  {
    id: 'k6',
    name: 'T-Shirt 6',
    price: 37.00,
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 4
  },
  {
    id: 'k7',
    name: 'T-Shirt 7',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 1
  },
  {
    id: 'k8',
    name: 'T-Shirt 8',
    price: 95.00,
    image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 4
  }
];

export const sportProducts: Product[] = [
  {
    id: 's1',
    name: 'sport',
    price: 22.00,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5_5n19tlqlrG6sciaNNY8iUKuRx3xcP2Wog&s',
    category: 'sport',
    stock: 5
  },
  {
    id: 's2',
    name: 'sport 2',
    price: 36.00,
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=500&fit=crop',
    category: 'sport',
    stock: 4
  },
  {
    id: 's3',
    name: 'sport 3',
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop',
    category: 'sport',
    stock: 2
  },
  {
    id: 's4',
    name: 'sport 4',
    price: 36.00,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=500&fit=crop',
    category: 'sport',
    stock: 11
  },
  {
    id: 's5',
    name: 'sport 5',
    price: 29.00,
    image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=400&h=500&fit=crop',
    category: 'sport',
    stock: 4
  },
  {
    id: 's6',
    name: 'sport 6',
    price: 52.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop',
    category: 'sport',
    stock: 1
  },
  {
    id: 's7',
    name: 'sport 7',
    price: 21.00,
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=500&fit=crop',
    category: 'sport',
    stock: 1
  },
  {
    id: 's8',
    name: 'sport 8',
    price: 63.00,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop',
    category: 'sport',
    stock: 4
  }
];

export const shoesProducts: Product[] = [
  {
    id: 'sh1',
    name: 'shoes',
    price: 10.00,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 2
  },
  {
    id: 'sh2',
    name: 'shoes 2',
    price: 31.00,
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 3
  },
  {
    id: 'sh3',
    name: 'shoes 3',
    price: 13.00,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 1
  },
  {
    id: 'sh4',
    name: 'shoes 4',
    price: 46.00,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 5
  },
  {
    id: 'sh5',
    name: 'shoes 5',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 3
  },
  {
    id: 'sh6',
    name: 'shoes 6',
    price: 36.00,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 5
  },
  {
    id: 'sh7',
    name: 'shoes 7',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 2
  },
  {
    id: 'sh8',
    name: 'shoes 8',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=500&fit=crop',
    category: 'shoes',
    stock: 1
  }
];

export const electronicsProducts: Product[] = [
  {
    id: 'e1',
    name: 'Electronics',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop',
    category: 'electronics',
    stock: 5
  },
  {
    id: 'e2',
    name: 'Electronics 2',
    price: 33.00,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop',
    category: 'electronics',
    stock: 1
  },
  {
    id: 'e3',
    name: 'Electronics 3',
    price: 13.00,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=500&fit=crop',
    category: 'electronics',
    stock: 9
  },
  {
    id: 'e4',
    name: 'electronics 4',
    price: 43.00,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=500&fit=crop',
    category: 'electronics',
    stock: 4
  },
  {
    id: 'e5',
    name: 'electronics 5',
    price: 78.00,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtvxvqvcaXK0_AAGVUCGbpBlbYflMES6qjHA&s',
    category: 'electronics',
    stock: 2
  },
  {
    id: 'e6',
    name: 'electronics 6',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400&h=500&fit=crop',
    category: 'electronics',
    stock: 3
  },
  {
    id: 'e7',
    name: 'electronics 7',
    price: 25.00,
    image: 'data:image/jpeg;base64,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',
    category: 'electronics',
    stock: 1
  },
  {
    id: 'e8',
    name: 'electronics 8',
    price: 51.00,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=500&fit=crop',
    category: 'electronics',
    stock: 6
  }
];

export const allProducts: Product[] = [
  ...menProducts,
  ...womenProducts,
  ...kidsProducts,
  ...sportProducts,
  ...shoesProducts,
  ...electronicsProducts
];

export const offersProducts: Product[] = [
  {
    id: 'o1',
    name: 'Casual T-Shirt 2',
    price: 44.80,
    originalPrice: 56.00,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop',
    category: 'men',
    stock: 11
  },
  {
    id: 'o2',
    name: 'Casual T-Shirt 6',
    price: 16.15,
    originalPrice: 19.00,
    discount: 15,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop',
    category: 'men',
    stock: 5
  },
  {
    id: 'o3',
    name: 'Casual T-Shirt',
    price: 32.00,
    originalPrice: 80.00,
    discount: 60,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    category: 'men',
    stock: 5
  },
  {
    id: 'o4',
    name: 'Casual T-Shirt 7',
    price: 150.00,
    originalPrice: 1000.00,
    discount: 85,
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&h=500&fit=crop',
    category: 'men',
    stock: 6
  },
  {
    id: 'o5',
    name: 'T-Shirt',
    price: 24.00,
    originalPrice: 30.00,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 3
  },
  {
    id: 'o6',
    name: 'T-Shirt 2',
    price: 25.41,
    originalPrice: 33.00,
    discount: 23,
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 5
  },
  {
    id: 'o7',
    name: 'T-Shirt 3',
    price: 31.90,
    originalPrice: 55.00,
    discount: 42,
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 7
  },
  {
    id: 'o8',
    name: 'T-Shirt 4',
    price: 88.00,
    originalPrice: 100.00,
    discount: 12,
    image: 'https://images.unsplash.com/photo-1542384701-c0e46e0eda04?w=400&h=500&fit=crop',
    category: 'kids',
    stock: 2
  }
];

export const getProductsByCategory = (categorySlug: string): Product[] => {
  switch (categorySlug) {
    case 'men':
      return menProducts;
    case 'women':
      return womenProducts;
    case 'kids':
      return kidsProducts;
    case 'sport':
      return sportProducts;
    case 'shoes':
      return shoesProducts;
    case 'electronics':
      return electronicsProducts;
    default:
      return [];
  }
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return allProducts.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
};
