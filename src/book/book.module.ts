import { Module } from '@nestjs/common';
import { BookController } from './controllers/book.controller';
import { CreateBookService } from './services/create-book.service';
import { BookRepository } from './repositories/book.repository';

@Module({
  imports: [],
  controllers: [BookController],
  providers: [CreateBookService, BookRepository],
})
export class BookModule {}
