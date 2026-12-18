const examples = {
  '/first-steps': ['running-the-application', '서버 상태 확인하기',
    '새 프로젝트의 src/app.controller.ts를 아래 코드로 바꾸고 npm run start:dev를 실행하세요. 브라우저에서 http://localhost:3000/health를 열면 상태와 서비스 이름이 JSON으로 표시됩니다.',
    `import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return { status: 'ok', service: 'learning-note' };
  }
}`],
  '/controllers': ['query-parameters', '경로와 쿼리 매개변수 조합하기',
    'src/app.controller.ts에 적용하고 /notes/7?mode=preview와 /notes/7을 비교하세요. 두 요청의 id는 같은 문자열이고, 두 번째 요청에는 기본값인 full이 적용됩니다.',
    `import { Controller, Get, Param, Query } from '@nestjs/common';

@Controller('notes')
export class AppController {
  @Get(':id')
  read(@Param('id') id: string, @Query('mode') mode = 'full') {
    return { id, mode };
  }
}`],
  '/providers': ['dependency-injection', '생성자로 서비스 주입하기',
    '새 프로젝트의 src/app.module.ts에 다음 코드를 넣으세요. /topics를 열면 서비스가 반환한 배열이 표시됩니다. TopicsService를 providers에서 빼고 다시 실행하면 Nest가 어떤 의존성을 찾지 못하는지 확인할 수 있습니다.',
    `import { Controller, Get, Injectable, Module } from '@nestjs/common';

@Injectable()
class TopicsService {
  list() {
    return ['컨트롤러', '프로바이더', '모듈'];
  }
}

@Controller('topics')
class TopicsController {
  constructor(private readonly topics: TopicsService) {}

  @Get()
  findAll() {
    return this.topics.list();
  }
}

@Module({
  controllers: [TopicsController],
  providers: [TopicsService],
})
export class AppModule {}`],
  '/pipes': ['binding-pipes', '문자열을 정수로 변환하기',
    '기본 프로젝트의 src/app.controller.ts를 바꾸고 /pages/3과 /pages/abc를 차례로 요청하세요. 첫 번째 요청은 숫자 4를 next에 담아 반환합니다. 두 번째 요청은 핸들러를 실행하기 전에 400 오류로 처리됩니다.',
    `import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

@Controller('pages')
export class AppController {
  @Get(':number')
  page(@Param('number', ParseIntPipe) number: number) {
    return { current: number, next: number + 1 };
  }
}`],
  '/exception-filters': ['throwing-standard-exceptions', '없는 노트에 404 응답 보내기',
    'src/app.controller.ts를 아래 코드로 교체하세요. /notes/1에는 노트가 표시되고 /notes/2에는 Nest의 기본 예외 필터가 만든 오류 응답이 표시됩니다.',
    `import { Controller, Get, NotFoundException, Param } from '@nestjs/common';

@Controller('notes')
export class AppController {
  @Get(':id')
  findOne(@Param('id') id: string) {
    const notes = [{ id: '1', title: 'NestJS 시작하기' }];
    const note = notes.find(item => item.id === id);
    if (!note) throw new NotFoundException('노트를 찾을 수 없습니다.');
    return note;
  }
}`]
}
