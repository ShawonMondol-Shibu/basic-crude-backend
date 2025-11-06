import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  private product = [
    {
      title: 'MacbookPro15,4',
      description: "It's a intel based 2019 MacbookPro. it was ",
    },
  ];
}
