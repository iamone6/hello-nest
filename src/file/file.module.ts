import { Module } from '@nestjs/common';
// import { FileModule as CommonFileModule } from '../common/file/file.module';
import { FileController } from './file.controller';

@Module({
  // imports: [CommonFileModule],
  controllers: [FileController],
})
export class FileModule {}
