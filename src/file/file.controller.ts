import { Controller, Get, Param } from '@nestjs/common';
import { FileService } from '../common/file/file.service';

@Controller('file')
export class FileController {
  // common/file/file.service common/file/file.module 에 의해 @Global()
  constructor(private readonly fileService: FileService) {}

  @Get('data/:fileName')
  public async getData(@Param('fileName') fileName: string): Promise<string> {
    // return await this.fileService.readFile(process.cwd(), fileName);
    const ret: string = await this.fileService.readFile(
      process.cwd(),
      fileName,
    );
    return ret.replace(/\n/g, '<br>');
  }
}
