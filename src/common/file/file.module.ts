import { Global, Module } from '@nestjs/common';
import { FileService } from './file.service';

// 이 모듈은 전역으로 자동 등록될것임
@Global()
// 이 FileModule class 는 providers 와 exports 가 지정됨 모듈 클래스임을 명시함
@Module({
  providers: [FileService], // 이 모듈은 FileService 를 DI 로 제공함
  exports: [FileService], // 이 모둘은 FileService 를 다른 모듈에서도 사용할 수 있게 함
})
export class FileModule {}
