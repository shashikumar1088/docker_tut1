import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { appendFileSync, readFileSync } from 'fs';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    console.log('sss');
    return this.appService.getHello();
  }

  @Get("/write")
  writeFile(): string {
    // Write content to the specified file
    appendFileSync("doc/test.html", "fsafasf" + '\n');

    return `File 'test.html' written successfully.`;
  }

  @Get('read') // GET /file/read?filename=output.txt
  readFile(): string {
    try {
      const content = readFileSync("doc/test.html", 'utf-8');
      return content;
    } catch (err) {
      return `Error reading file: ${err.message}`;
    }
  }


}
