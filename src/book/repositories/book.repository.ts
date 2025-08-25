import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { CreateBookDto } from '../dtos/create-book.dto';
import { BookEntity } from '../entities/book.model';

@Injectable()
export class BookRepository {
  private books: BookEntity[] = [];

  create(payload: CreateBookDto) {
    this.books.push({
      id: randomUUID(),
      name: payload.name,
      author: payload.author,
      createdAt: new Date(),
    });
  }

  getAll(): BookEntity[] {
    return this.books;
  }
}
