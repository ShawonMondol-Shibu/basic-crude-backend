import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  private products = [
    {
      id: 1,
      title: 'MacbookPro15,4',
      description:
        "It's a intel based 2019 MacbookPro. it was released at 2019",
      image: '',
    },
    {
      id: 2,
      title: 'Dell latitude 5400',
      description:
        "It's a core i5 8th gen  intel based 2019 Dell latitude series laptop. it was released at 2019",
      image: '',
    },
    {
      id: 3,
      title: 'Infinix Hot 12 play',
      description: "It's a infinix brand phone.",
      image: '',
    },
    {
      id: 4,
      title: 'Hackintosh',
      description:
        "It's a core i5 4th gen intel based Desktop PC. it was Built by shawon mondol shibu",
      image: '',
    },
  ];

  product() {
    return this.products;
  }

  oneProduct(id: number) {
    const product = this.products.find((item) => item.id === id);
    return product;
  }

  createProduct(product: {
    title: string;
    description: string;
    image: string;
  }) {
    const productByHighestId = this.products.sort((a, b) => b.id - a.id);
    const newProduct = { id: productByHighestId[0].id + 1, ...product };
    this.products.push(newProduct);
    return newProduct;
  }

  updateProduct(
    id: number,
    updatedProduct: { title?: string; description?: string; image?: string },
  ) {
    this.products = this.products.filter((item) => {
      if (item.id === id) {
        return { ...item, ...updatedProduct };
      }
      return item;
    });
    this.oneProduct(id);
  }

  deletedProduct(id: number) {
    const removedProduct = this.oneProduct(id);
    this.products.find((item) => item.id !== id);
    return removedProduct;
  }
}
