# hello-nest 프로젝트

## 프로젝트 개요

NestJS 기반의 백엔드 API 서버 프로젝트입니다.

## 기술 스택

- **프레임워크**: NestJS 11
- **언어**: TypeScript 5.7
- **런타임**: Node.js
- **HTTP 서버**: Express (via `@nestjs/platform-express`)
- **테스트**: Jest + Supertest

## 프로젝트 구조

```
src/
├── main.ts               # 애플리케이션 진입점 (포트: 3000)
├── app.module.ts         # 루트 모듈
├── app.controller.ts     # 루트 컨트롤러
├── app.controller.spec.ts # 컨트롤러 단위 테스트
└── app.service.ts        # 루트 서비스
test/
└── app.e2e-spec.ts       # E2E 테스트
```

## 주요 명령어

```bash
# 개발 서버 실행 (파일 변경 감지)
npm run start:dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start:prod

# 단위 테스트
npm test

# E2E 테스트
npm run test:e2e

# 테스트 커버리지
npm run test:cov

# 코드 포맷팅
npm run format

# 린트 (자동 수정 포함)
npm run lint
```

## 개발 가이드라인

- 새 모듈은 `nest generate module <이름>` 명령으로 생성
- 새 컨트롤러는 `nest generate controller <이름>` 명령으로 생성
- 새 서비스는 `nest generate service <이름>` 명령으로 생성
- 모든 비즈니스 로직은 서비스 레이어에 위치
- 컨트롤러는 HTTP 요청 처리만 담당
