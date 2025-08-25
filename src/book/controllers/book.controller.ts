import { Body, Controller, Inject, Post } from '@nestjs/common';

import { CreateBookDto } from '../dtos/create-book.dto';
import { CreateBookService } from '../services/create-book.service';

@Controller('books')
export class BookController {
  @Inject()
  private createBookService: CreateBookService;

  @Post()
  public createBook(@Body() payload: CreateBookDto) {
    this.createBookService.execute(payload);
  }
}
