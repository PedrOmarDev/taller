import { Inject, Injectable } from '@nestjs/common';

import { BookRepository } from '../repositories/book.repository';
import { CreateBookDto } from '../dtos/create-book.dto';

@Injectable()
export class CreateBookService {
  @Inject()
  private bookRepository: BookRepository;

  execute(payload: CreateBookDto) {
    this.bookRepository.create(payload);
  }
}
