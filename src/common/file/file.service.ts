import { Injectable } from '@nestjs/common';
import * as fs from 'node:fs/promises';
import path from 'node:path';

@Injectable()
export class FileService {
  public async readFile(filePath: string, fileName: string): Promise<string> {
    console.log(`filePath ${filePath}, fileName: ${fileName}`);
    return await fs.readFile(path.join(filePath, fileName), {
      encoding: 'utf-8',
    });
  }

  public async writeFile(
    filePath: string,
    fileName: string,
    contents: string,
  ): Promise<boolean> {
    try {
      await fs.writeFile(path.join(filePath, fileName), contents);
      return true;
    } catch {
      return false;
    }
  }

  public async existsFile(
    filePath: string,
    fileName: string,
  ): Promise<boolean> {
    try {
      await fs.access(path.join(filePath, fileName));
      return true;
    } catch {
      return false;
    }
  }
}
