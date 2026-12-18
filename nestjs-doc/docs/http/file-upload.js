registerDocument("/http/file-upload", {
  ko: `<p>두 방향으로 파일들을 다룹니다. 클라이언트 업로드 및 스트리밍 파일을 클라이언트로 전송합니다. <a href="#/http/file-upload#streaming-files">↗ streaming files</a></p>
<blockquote>
<p>유형과 크기 체크, S3 저장, quotas 및 만료 링크와 함께 전체 업로드 서비스를 위해 Node.js에서 파일 업로드 서비스를 따르십시오. <a href="#/tutorials/file-uploads">↗ Build a file upload service in Node.js</a></p>
</blockquote>
<p>파일 업로드를 처리하려면 Nest는 Express의 <a href="https://github.com/expressjs/multer">multer</a> Middleware Package를 기반으로 내장 모듈을 제공합니다. Multer는 <code>multipart/form-data</code> 형식으로 게시된 데이터를 처리하며 주로 HTTP <code>POST</code> 요청으로 파일을 업로드하는 데 사용됩니다. 모듈은 완전히 구성이 가능하므로 애플리케이션의 요구 사항에 대한 동작을 조정할 수 있습니다.</p>
<blockquote>
<p>경고 Multer는 <code>multipart/form-data</code> 형식에 있지 않는 데이터를 처리 할 수 없습니다.</p>
</blockquote>
<blockquote>
<p>힌트 <a href="#/http/file-upload#fastify">Fastify</a>Adapter에서 애플리케이션이 실행되면 동일한 인터셉터는 <code>@nestjs/platform-fastify</code> 패키지에서 사용할 수 있으며, Multer 대신 @fastify / multipart로 백업하고,이 장에서 설명 된 데코레이터 및 파이프가 변경되지 않습니다. import path changes만 - 아래의 Fastify 섹션을 참조하세요. <a href="https://github.com/fastify/fastify-multipart">↗ @fastify/multipart</a></p>
</blockquote>
<blockquote>
<p>애플리케이션이 <code>NodeAdapter</code>에서 실행되면 <code>@nestjs/platform-node</code> 대신 @nestjs /platform-ode에서 인터셉터와 <code>MulterModule</code>을 가져옵니다. 그들은 같은 Multer 기반 상호 작용자이므로이 장의 모든 것이 변하지 않습니다.</p>
</blockquote>
<p>유형 안전을 위해, Multer 유형 정의를 설치하십시오:</p>
<pre data-lang="shell"><code>$ npm i -D @types/multer</code></pre>
<p>이 패키지를 설치하면 <code>Express.Multer.File</code> 타입(<code>Express</code> 네임스페이스를 <code>import { Express } from 'express'</code>)으로 사용할 수 있습니다.</p>
<h2 id="basic-example">Basic 예제</h2>
<p>단일 파일을 업로드하려면 <code>FileInterceptor()</code> 인터셉터를 라우트 핸들러에 바인딩하고 <code>@UploadedFile()</code> 데코레이터와 함께 요청에서 파일을 추출하십시오.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FileInterceptor('file'))
uploadFile(@UploadedFile() file: Express.Multer.File) {
  console.log(file);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@UseInterceptors(FileInterceptor('file'))
@Bind(UploadedFile())
uploadFile(file) {
  console.log(file);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>FileInterceptor()</code> 데코레이터는 <code>@nestjs/platform-express</code> 포장에서 내보내기됩니다. <code>@UploadedFile()</code> 데코레이터는 <code>@nestjs/common</code>에서 내보내기됩니다.</p>
</blockquote>
<p><code>FileInterceptor()</code> 데코레이터는 두 가지 인수를 취합니다.</p>
<ul>
<li><code>fieldName</code>: 파일을 보유하는 HTML 양식 필드의 이름</li>
<li><code>options</code>: <code>MulterOptions</code> 타입의 선택 객체. 이 같은 객체는 Multer constructor가 허용한다 (물터 <code>options</code>). <a href="https://github.com/expressjs/multer#multeropts">↗ Multer options</a></li>
</ul>
<blockquote>
<p>경고 <code>FileInterceptor()</code>은 Google Firebase 또는 기타와 같은 타사 클라우드 프로바이더와 호환되지 않을 수 있습니다.</p>
</blockquote>
<h2 id="file-validation">파일 검증</h2>
<p>파일 크기 또는 MIME 유형과 같은 들어오는 파일 메타데이터를 검증하고 싶습니다. 이렇게하려면 파이프를 만들고 <code>@UploadedFile()</code>로 장식 된 매개 변수에 바인딩하십시오. 다음 예제는 기본 파일 크기 검증 파이프를 구현합니다. <a href="#/pipes">↗ pipe</a></p>
<pre data-lang="typescript"><code>import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';

@Injectable()
export class FileSizeValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    // "value" is an object containing the file's attributes and metadata
    const oneKb = 1000;
    return value.size &lt; oneKb;
  }
}</code></pre>
<p><code>FileInterceptor</code>과 함께 다음과 같이 사용하십시오.</p>
<pre data-lang="typescript"><code>@Post('file')
@UseInterceptors(FileInterceptor('file'))
uploadFileAndValidate(@UploadedFile(
  new FileSizeValidationPipe(),
  // other pipes can be added here
) file: Express.Multer.File, ) {
  return file;
}</code></pre>
<p>일반적인 경우 Nest는 내장 파이프, <code>ParseFilePipe</code>을 제공하므로 새 파일 검증이 추가되는 방법을 표준화합니다.</p>
<pre data-lang="typescript"><code>@Post('file')
uploadFileAndPassValidation(
  @Body() body: SampleDto,
  @UploadedFile(
    new ParseFilePipe({
      validators: [
        // ... Set of file validator instances here
      ]
    })
  )
  file: Express.Multer.File,
) {
  return {
    body,
    file: file.buffer.toString(),
  };
}</code></pre>
<p><code>ParseFilePipe</code>은 실행할 파일 검증자의 배열을 요구합니다. 검증자는 아래에 설명됩니다. 관은 또한 2개의 선택적인 선택권을 받아들입니다:</p>
<table>
<tr>
<td><code>errorHttpStatusCode</code></td>
<td>HTTP 상태 코드는 유효성 검사기가 실패한 경우로 던져집니다. 기본값은 <code>400</code> (BAD REQUEST)입니다.</td>
</tr>
<tr>
<td><code>exceptionFactory</code></td>
<td>오류 메시지를 수신하고 오류를 반환하는 공장.</td>
</tr>
</table>
<p>이 관에 의해 사용되는 검증자는 내장된 구현 또는 추상 <code>FileValidator</code> 클래스의 자신의 하위 클래스 중 하나입니다:</p>
<pre data-lang="typescript"><code>export abstract class FileValidator&lt;TValidationOptions = Record&lt;string, any&gt;&gt; {
  constructor(protected readonly validationOptions: TValidationOptions) {}

  /**
   * Indicates if this file should be considered valid, according to the options passed in the constructor.
   * @param file the file from the request object
   */
  abstract isValid(file?: any): boolean | Promise&lt;boolean&gt;;

  /**
   * Builds an error message in case the validation fails.
   * @param file the file from the request object
   */
  abstract buildErrorMessage(file: any): string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>isValid()</code> 방법은 비동기일 수 있습니다. 타입의 안전에 대해서는 Express(기본 HTTP 어댑터)를 사용할 때 <code>file</code> 매개 변수를 <code>Express.Multer.File</code>로 입력합니다.</p>
</blockquote>
<p>A <code>FileValidator</code>은 파일 객체를 수신하고 생성자에 전달된 옵션에 따라 검증됩니다. Nest는 두 개의 내장 구현을 제공합니다.</p>
<ul>
<li><code>MaxFileSizeValidator</code>는 파일 크기가 제공된 값보다 적은 수를 확인합니다.</li>
<li><code>FileTypeValidator</code>은 파일의 MIME 유형이 주어진 문자열 또는 정규 표현식과 일치한다는 것을 확인합니다. 기본적으로, 파일 내용의 마법 번호에서 MIME 유형을 결정합니다. <a href="https://www.ibm.com/support/pages/what-magic-number">↗ magic number</a></li>
</ul>
<p>다음 스니펫은 <code>ParseFilePipe</code>과의 두 검증자를 사용합니다.</p>
<pre data-lang="typescript"><code>@UploadedFile(
  new ParseFilePipe({
    validators: [
      new MaxFileSizeValidator({ maxSize: 1000 }),
      new FileTypeValidator({ fileType: 'image/jpeg' }),
    ],
  }),
)
file: Express.Multer.File,</code></pre>
<blockquote>
<p>경고 <code>FileTypeValidator</code>는 파일의 시작을 확인합니다. <code>overrideMimeType: true</code>를 설정하지 않고 <code>file.mimetype</code>를 감지한 유형과 <code>file.mimetype</code> 및 <code>file.originalname</code>로 교체하는 것은 여전히 클라이언트에서 온다. 파일도 한 번에 유효한 이미지와 유효 HTML이 될 수 있으므로 업로드를 제공 할 때 파일 이름을 스스로 생성하고 <code>X-Content-Type-Options: nosniff</code> (파일 저장 참조)을 보내십시오. <a href="#/application/file-storage">↗ 파일 저장소</a></p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> validators의 목록이 오래 자라면, 별도의 파일에 배열을 정의하고 <code>fileValidators</code>과 같은 이름을 지어 놓습니다.</p>
</blockquote>
<p>또는 <code>ParseFilePipeBuilder</code> 클래스의 유효성을 구성합니다. 빌더는 각 검증기를 즉시 즉시 구현하므로 옵션 만 전달합니다.</p>
<pre data-lang="typescript"><code>@UploadedFile(
  new ParseFilePipeBuilder()
    .addFileTypeValidator({
      fileType: 'jpeg',
    })
    .addMaxSizeValidator({
      maxSize: 1000
    })
    .build({
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY
    }),
)
file: Express.Multer.File,</code></pre>
<blockquote>
<p><strong>Hint</strong> A 파일은 기본적으로 필요합니다. 선택적으로 <code>build()</code> 방법 (<code>errorHttpStatusCode</code>)의 옵션에서 <code>fileIsRequired: false</code>을 통과하십시오.</p>
</blockquote>
<h2 id="array-of-files">파일의 배열</h2>
<p>단일 필드 이름에 의해 식별 된 파일의 배열을 업로드하려면 <strong>Files</strong>Interceptor() 데코레이터를 사용하십시오 (이름에 복수 파일을 표시하십시오). 세 가지 인수가 걸립니다.</p>
<ul>
<li><code>fieldName</code>을 설명합니다. 위에서 설명한대로.</li>
<li><code>maxCount</code>: 수락하는 파일의 선택적인 최대 수</li>
<li><code>options</code>: 위에 기술되는 것과 같이 선택적인 <code>MulterOptions</code> 목표,</li>
</ul>
<p><code>FilesInterceptor()</code>을 사용할 때 <code>request</code>에서 <code>@UploadedFiles()</code> 데코레이터를 추출합니다.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FilesInterceptor('files'))
uploadFile(@UploadedFiles() files: Array&lt;Express.Multer.File&gt;) {
  console.log(files);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@UseInterceptors(FilesInterceptor('files'))
@Bind(UploadedFiles())
uploadFile(files) {
  console.log(files);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> <code>FilesInterceptor()</code> 데코레이터는 <code>@nestjs/platform-express</code> 포장에서 내보내기됩니다. <code>@UploadedFiles()</code> 데코레이터는 <code>@nestjs/common</code>에서 내보내기됩니다.</p>
</blockquote>
<h2 id="validating-an-array-of-files">파일의 배열을 검증하는 설명입니다.</h2>
<p>업로드 된 파일의 배열을 검증하려면 <code>ParseFilePipeBuilder</code>과 <code>@UploadedFiles()</code> 데코레이터로 구성된 파이프를 통과하십시오. 등록 된 검증자는 배열의 각 파일에 대해 실행합니다.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FilesInterceptor('files', 5))
uploadFiles(
  @UploadedFiles(
    new ParseFilePipeBuilder()
      .addFileTypeValidator({
        fileType: /^image\\/(jpeg|png|gif)$/,
      })
      .addMaxSizeValidator({ maxSize: 5242880 })
      .build({
        errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      }),
  )
  files: Array&lt;Express.Multer.File&gt;,
) {
  console.log(files);
}</code></pre>
<h2 id="multiple-files">여러 파일들</h2>
<p>다른 필드 이름에서 여러 파일을 업로드하려면 <code>FileFieldsInterceptor()</code> 데코레이터를 사용하십시오. 두 가지 인수가 있습니다.</p>
<ul>
<li><code>uploadedFields</code>: 필요한 <code>name</code> 속성 ( 필드 <code>name</code>) 및 옵션 <code>maxCount</code> 속성과 각각 객체의 배열</li>
<li><code>options</code>: 위에 기술되는 것과 같이 선택적인 <code>MulterOptions</code> 목표,</li>
</ul>
<p><code>FileFieldsInterceptor()</code>을 사용할 때 <code>request</code>에서 <code>@UploadedFiles()</code> 데코레이터를 추출합니다.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FileFieldsInterceptor([
  { name: 'avatar', maxCount: 1 },
  { name: 'background', maxCount: 1 },
]))
uploadFile(@UploadedFiles() files: { avatar?: Express.Multer.File[], background?: Express.Multer.File[] }) {
  console.log(files);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@Bind(UploadedFiles())
@UseInterceptors(FileFieldsInterceptor([
  { name: 'avatar', maxCount: 1 },
  { name: 'background', maxCount: 1 },
]))
uploadFile(files) {
  console.log(files);
}</code></pre>
<h2 id="any-files">모든 파일</h2>
<p>어떤 필드 이름 아래 파일을 수락하려면 <code>AnyFilesInterceptor()</code> 데코레이터를 사용하십시오. 위에서 설명 한대로 옵션 <code>options</code> 객체를 허용합니다.</p>
<p><code>AnyFilesInterceptor()</code>을 사용할 때 <code>request</code>에서 <code>@UploadedFiles()</code> 데코레이터를 추출합니다.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(AnyFilesInterceptor())
uploadFile(@UploadedFiles() files: Array&lt;Express.Multer.File&gt;) {
  console.log(files);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@Bind(UploadedFiles())
@UseInterceptors(AnyFilesInterceptor())
uploadFile(files) {
  console.log(files);
}</code></pre>
<h2 id="no-files">파일이 없습니다.</h2>
<p><code>multipart/form-data</code>을 파일 업로드하지 않고 <code>NoFilesInterceptor</code>를 사용. 그것은 요청 신체의 속성으로 멀티 파트 필드를 설정합니다. 파일을 포함하는 요청은 <code>BadRequestException</code>로 거부됩니다.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(NoFilesInterceptor())
handleMultiPartData(@Body() body) {
  console.log(body)
}</code></pre>
<h2 id="default-options">기본 옵션</h2>
<p>위에서 설명한대로 각 파일 인터셉터에 Multer 옵션을 전달할 수 있습니다. 기본 옵션을 설정하려면 <code>MulterModule</code>를 가져올 때 정적 <code>register()</code> 메소드를 호출합니다. 모든 Multer 옵션이 적용됩니다. <a href="https://github.com/expressjs/multer#multeropts">↗ Multer options</a></p>
<pre data-lang="typescript"><code>MulterModule.register({
  dest: './upload',
});</code></pre>
<blockquote>
<p><code>MulterModule</code> 클래스는 <code>@nestjs/platform-express</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p>파일 상호명은 이 기본값을 초과하는 것을 갖는다. NestJS v12.0.4로 시작하면 두 개의 <code>limits</code> 객체가 키로 결합되어 <code>limits.fileSize</code>만 설정하는 루트는 <code>limits.files</code>과 같은 기본을 유지합니다. 함수는, interceptor의 <code>limits</code>가 기본값을 전적으로 대체한다. NestJS v12.5로 시작해서, <code>undefined</code> 또는 <code>null</code>인 노선 옵션 또는 제한은 설정되지 않는 구성 값과 같은, 왼쪽, 그래서 모듈의 값이 유지됩니다. 한 경로에 모듈 제한을 들어 올리려면 <code>Infinity</code>로 설정하십시오.</p>
<h2 id="async-configuration">비동기 설정</h2>
<p><code>MulterModule</code> 옵션이 기본적으로 대신 <code>registerAsync()</code> 메소드를 사용합니다. 가장 동적 모듈과 마찬가지로, 동기화 구성에 대한 여러 기법을 지원합니다.</p>
<p>1개의 기술은 공장 기능을 이용하기 위한 것입니다:</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  useFactory: () =&gt; ({
    dest: './upload',
  }),
});</code></pre>
<p>다른 공장 프로바이더 같이, 공장 기능은 <code>async</code>일 수 있고 <code>inject</code>를 통해서 <code>inject</code> 의존도 할 수 있습니다. <a href="#/fundamentals/custom-providers#factory-providers-usefactory">↗ factory providers</a></p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    dest: configService.get&lt;string&gt;('MULTER_DEST'),
  }),
  inject: [ConfigService],
});</code></pre>
<p>또는, 당신은 아래에 표시된 것과 같이 공장 대신에 종류를 사용하여 <code>MulterModule</code>를 구성할 수 있습니다:</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  useClass: MulterConfigService,
});</code></pre>
<p><code>MulterModule</code> 내부 <code>MulterConfigService</code>을 즉시 구현하고 옵션 객체를 얻기 위해 <code>createMulterOptions()</code> 메소드를 호출합니다. 이 작업을 위해 <code>MulterConfigService</code>은 <code>MulterOptionsFactory</code> 인터페이스를 구현해야 합니다.</p>
<pre data-lang="typescript"><code>@Injectable()
class MulterConfigService implements MulterOptionsFactory {
  createMulterOptions(): MulterModuleOptions {
    return {
      dest: './upload',
    };
  }
}</code></pre>
<p><code>MulterModule</code> 내부의 개인 복사를 만들기 대신 기존 옵션 프로바이더를 재사용하려면 <code>useExisting</code> 구문을 사용하십시오.</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p><code>extraProviders</code>을 <code>registerAsync()</code>로 전달할 수 있습니다. 이 프로바이더는 모듈의 프로바이더와 합병됩니다.</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  imports: [ConfigModule],
  useClass: ConfigService,
  extraProviders: [MyAdditionalProvider],
});</code></pre>
<p>이 공장은 기능 또는 종류 constructor가 추가 의존성을 필요로 할 때 유용합니다.</p>
<h2 id="memory-usage-and-storage">메모리 사용 및 저장</h2>
<p>기본적으로 Multer는 in-memory storage engine (<code>memoryStorage()</code>)을 사용합니다. 모든 업로드 파일은 메모리에 완전히 읽고 <code>Buffer</code>의 <code>file.buffer</code>에 노출됩니다. handler가 실행되기 전에. 이 작은 파일 (아바타 또는 CSV 가져 오기)에 편리합니다. 그러나 각 in-flight 업로드는 크기로 많은 메모리를 점유하므로 큰 파일이나 많은 동시 업로드는 신속하게 프로세스의 메모리를 배출 할 수 있습니다.</p>
<blockquote>
<p>경고 Multer는 기본적으로 업로드된 파일의 크기를 제한하지 않습니다. 메모리에 파일을 유지하면 항상 <code>limits.fileSize</code>을 설정합니다.</p>
</blockquote>
<h3 id="file-size-limit">파일 크기 제한</h3>
<p><code>limits</code> 옵션을 사용하여 <code>files</code>를 너무 커서 큰 것을 거부합니다. 제한이 초과되면 Nest는 <code>413 File too large</code> 오류 (<code>fileSize</code>) 또는 <code>400 Bad Request</code> (<code>files</code>와 같은 다른 <code>limits</code>의 경우)와 라우트 핸들러가 호출되지 않습니다.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(
  FileInterceptor('file', {
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  }),
)
uploadFile(@UploadedFile() file: Express.Multer.File) {
  console.log(file.size);
}</code></pre>
<blockquote>
<p>전체 파일이 수신 된 후 실행되는 <strong>Hint</strong> Unlike <code>MaxFileSizeValidator</code>, <code>limits.fileSize</code>는 Multer가 파일을 저장하고 제한이 도달 한대로 요청을 거부하므로 크기를 초과하는 파일은 완전히 메모리 또는 디스크에 도달하지 않습니다. 옵션 전체 목록의 <a href="https://github.com/expressjs/multer#limits">Multer limits</a>를 참조하십시오.</p>
</blockquote>
<p>NestJS v12.5로 시작, 요청 (텍스트 필드 및 파일, <code>limits.parts</code>)에 있는 부품의 수는 1000에, Fastify에 것과 같이, 그리고 더 많은 것을 가진 요구는 <code>400 Too many parts</code>로 거절됩니다. <code>limits.parts</code>이 올리지 않는 한 1000 이상 <code>limits.fields</code>, <code>limits.files</code> 또는 <code>maxCount</code>를 캡으로합니다. <code>Infinity</code>로 설정하여 한계를 들어 올리십시오.</p>
<h3 id="field-name-limits">필드 이름 제한</h3>
<p><code>user[address][city]</code> 또는 <code>tags[2]</code>와 같은 필드 이름은 요청 몸에 배열 된 객체와 배열을 구축합니다. 두 제한은 <code>fieldNestingDepth</code>, 배열 레벨의 수 (<code>a[b][c]</code>에는 2), <code>fieldArrayIndexLimit</code>, 가장 높은 배열 인덱스 (<code>tags[2]</code> 사용 색인 2). 하나의 초과하는 요청은 <code>400 Bad Request</code> 응답으로 거부됩니다. 그들은 각각 5 및 1000에 기본적으로 (무선은 무제한을 나타낸다), 그래서 단일 요청은 arbitrarily 깊은 몸 또는 거대한 배열을 만들 수 없다. NestJS v12.7의 앞에, 32에 기본적으로 <code>fieldNestingDepth</code>. <code>Infinity</code>에 제한을 설정하여 리프트하십시오.</p>
<h3 id="disk-storage">Disk storage</h3>
<p>파일 크기에 관계없이 메모리 사용 상수도를 유지하려면 <code>diskStorage()</code> 엔진을 사용하여 디스크에 업로드를 작성하십시오. Multer는 각 파일을 디스크에 가져 와서 파일 객체는 <code>destination</code>, <code>filename</code> 및 <code>path</code> 대신 <code>buffer</code>를 노출합니다.</p>
<pre data-lang="typescript"><code>import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';
import { diskStorage } from 'multer';

@Post('upload')
@UseInterceptors(
  FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) =&gt; {
        cb(null, \`\${randomUUID()}\${extname(file.originalname)}\`);
      },
    }),
    limits: { fileSize: 1024 * 1024 * 1024 }, // 1 GB
  }),
)
uploadFile(@UploadedFile() file: Express.Multer.File) {
  console.log(file.path);
}</code></pre>
<blockquote>
<p><code>diskStorage()</code> 및 <code>memoryStorage()</code> 기능은 <code>multer</code> 패키지에서 내보내기됩니다. <code>dest: './uploads'</code>를 패스하면 임의 이름 아래 디스크에 파일을 저장합니다. 문자열 대신 <code>destination</code> 함수를 전달하면 디렉터리를 생성하는 역할을 합니다.</p>
</blockquote>
<p>모듈의 모든 파일 인터셉터에 동일한 저장 및 제한을 적용하려면 기본 옵션 또는 동기화 구성으로 설정하십시오. <a href="#/http/file-upload#default-options">↗ default options</a> <a href="#/http/file-upload#async-configuration">↗ async configuration</a></p>
<p>디스크에 저장 된 파일은 자동으로 경로를 handler가 실행되면 제거되지 않습니다. 그(예를 들어 <code>unlink()</code>에서 <code>fs/promises</code>)로 삭제하면 처리가 실패할 때, 처리가 처리됩니다. NestJS v12.2로 시작하면 파이프가 요청을 거부합니다 (예를 들어 <code>ParseFilePipe</code> 유효성 검사가 실패했기 때문입니다), 라우트 핸들러가 실행되지 않으며 저장된 파일이 오류 응답이 전송되면 제거됩니다.</p>
<h3 id="sending-files-to-external-storage">외부 저장소에 파일을 전송하는 설명.</h3>
<p>S3, Cloudflare R2 또는 다른 외부 저장소에서 업로드하거나 메모리에 버퍼하지 않고 임시 파일을 작성하려면 도착 한 목적지에 각 파일을 스트리밍하는 <code>storage</code> 엔진을 사용하십시오. <a href="#/application/file-storage">@nestjs/storage</a> 패키지는 <code>FileInterceptor()</code>의 <code>storage</code> 옵션으로 전달하는 <code>uploadToDisk()</code>를 제공합니다. 제품 사진을 업로드하십시오. 다른 Multer <code>storage</code> 엔진은 동일한 방법을 사용합니다. <a href="#/application/file-storage#upload-product-photos">↗ Upload product photos</a> <a href="https://github.com/expressjs/multer/blob/main/StorageEngine.md">↗ storage engine</a></p>
<blockquote>
<p><code>FastifyAdapter</code>에 힌트, <code>FileStreamInterceptor()</code> 의 라우트 핸들러 내부의 스트림으로 파일을받을 수 있습니다. <a href="#/http/file-upload#streaming-uploads">스트리밍 업로드</a>를 참조하십시오.</p>
</blockquote>
<h2 id="fastify">Fastify</h2>
<p>NestJS v12.1부터, <code>FastifyAdapter</code>에서 실행되는 애플리케이션(빠른 어댑터 참조)은 같은 API로 파일 업로드를 처리할 수 있으며, <a href="https://github.com/fastify/fastify-multipart">@fastify/multipart</a> 플러그인 대신 Multer로 백업됩니다. 이 챕터에 설명된 인터셉터는 동일한 인수와 옵션을 가지고, 같은 방식으로 요청을 팝업하고, <code>@UploadedFile()</code>, <code>@UploadedFiles()</code>, <code>ParseFilePipe</code>, <code>ParseFilePipeBuilder</code> 및 내장 파일 검증기가 변경되지 않는 동안 동일한 오류 응답으로 실패합니다. <a href="#/http/performance#fastify-adapter">↗ Fastify 어댑터</a></p>
<p>먼저 플러그인을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i @fastify/multipart</code></pre>
<p>등록할 필요가 없습니다. <code>FastifyAdapter</code>은 플러그인을 자동으로 등록하여 애플리케이션 중 하나를 사용하므로 업로드 인터셉터 (애플리케이션에서, 그것은 전혀 등록되지 않습니다). 패키지가 설치되지 않은 경우, 애플리케이션은 오류가 남는 것을 시작하지 못합니다.</p>
<p>다음 <code>@nestjs/platform-express</code> 대신 <code>@nestjs/platform-fastify/multipart</code>에서 인터셉터를 가져 오기. 컨트롤러의 나머지는 <code>UploadedMultipartFile</code>로 입력되는 것과 같은 것을 제외하고는 동일하게 유지됩니다.</p>
<pre data-lang="typescript"><code>import {
  Controller,
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  FileInterceptor,
  type UploadedMultipartFile,
} from '@nestjs/platform-fastify/multipart';

@Controller('files')
export class FilesController {
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1000 }),
          new FileTypeValidator({ fileType: 'image/png' }),
        ],
      }),
    )
    file: UploadedMultipartFile,
  ) {
    console.log(file);
  }
}</code></pre>
<blockquote>
<p><code>@nestjs/platform-fastify/multipart</code>에서 내보내기 된 모든 것은 <code>@nestjs/platform-fastify</code> 패키지 루트에서 재 내보내기됩니다. <code>FastifyAdapter</code>: <code>ExpressAdapter</code>와 함께, 이 애플리케이션은 시작 실패, 그래서 <code>@nestjs/platform-express</code>에서 가져 오기 유지.</p>
</blockquote>
<p>아래 표는 Express API를 Fastify 카운터에 맵합니다.</p>
<table>
<thead>
<tr>
<th><code>@nestjs/platform-express</code></th>
<th><code>@nestjs/platform-fastify/multipart</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>FileInterceptor()</code>, <code>FilesInterceptor()</code>, <code>FileFieldsInterceptor()</code>, <code>AnyFilesInterceptor()</code>, <code>NoFilesInterceptor()</code></td>
<td>동일한 이름, 인수 및 옵션</td>
</tr>
<tr>
<td><code>MulterOptions</code></td>
<td><code>MultipartOptions</code></td>
</tr>
<tr>
<td><code>MulterModule</code>, <code>MulterOptionsFactory</code>, <code>createMulterOptions()</code></td>
<td><code>MultipartModule</code>, <code>MultipartOptionsFactory</code>, <code>createMultipartOptions()</code></td>
</tr>
<tr>
<td><code>Express.Multer.File</code></td>
<td><code>UploadedMultipartFile</code></td>
</tr>
<tr>
<td><code>memoryStorage()</code> 및 <code>diskStorage()</code> <code>multer</code> 패키지</td>
<td><code>memoryStorage()</code>과 <code>diskStorage()</code></td>
</tr>
<tr>
<td>-</td>
<td><code>FileStreamInterceptor()</code> (오름 uploads 참조) <a href="#/http/file-upload#streaming-uploads">↗ Streaming uploads</a></td>
</tr>
</tbody></table>
<p>상호명은 하나의 Multer가 허용한다. <code>dest</code>, <code>storage</code>, <code>limits</code> (물체, 또는 요청을 수신하는 함수는 하나), <code>fileFilter</code>, <code>preservePath</code> 및 <code>defParamCharset</code>. 업로드된 파일은 <code>req.file</code> 또는 <code>req.files</code> 및 텍스트 필드로 <code>req.body</code>로 노출되며 Multer와 정확히 동일합니다. <code>UploadedMultipartFile</code>은 <code>Express.Multer.File</code>과 같은 모양을 가지고 있으므로 <code>@types/multer</code> 패키지가 필요하지 않습니다.</p>
<p><code>MultipartModule</code>는 <code>imports</code>가 아닌 <code>MulterModule</code> 모듈의 업로드 인터셉터에 대한 기본 옵션을 설정합니다. <code>registerAsync()</code> 방법은 <code>useFactory</code> (<code>imports</code> 및 <code>inject</code>), <code>useClass</code> 및 <code>useExisting</code>을 받아들입니다.</p>
<pre data-lang="typescript"><code>MultipartModule.register({
  dest: './upload',
});</code></pre>
<h3 id="storage">스토리지</h3>
<p>Multer와 함께, 파일은 <code>dest</code> 또는 <code>storage</code> 옵션을 설정하지 않는 한 메모리 (<code>file.buffer</code>)에 보관됩니다. <code>dest</code>는 임의 이름 아래 주어진 폴더에 각 파일을 작성하고 <code>diskStorage()</code> 기능은 폴더와 파일 이름을 선택할 수 있습니다. <code>storage</code>는 <code>destination</code>, <code>filename</code> 및 <code>path</code>을 <code>buffer</code> 대신 파일에 설정합니다.</p>
<pre data-lang="typescript"><code>import {
  diskStorage,
  FileInterceptor,
  type UploadedMultipartFile,
} from '@nestjs/platform-fastify/multipart';

@Post('upload')
@UseInterceptors(
  FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) =&gt;
        callback(null, \`\${Date.now()}-\${file.originalname}\`),
    }),
  }),
)
uploadFile(@UploadedFile() file: UploadedMultipartFile) {
  console.log(file.path);
}</code></pre>
<p>저장 엔진은 Multer의 <code>storage</code> 엔진 계약 (<code>_handleFile()</code> 및 <code>_removeFile()</code>)를 따르고, 그래서 Multer의 자신의 <code>multer.diskStorage()</code> 및 제 3 자 Multer <code>storage</code> 엔진은 <code>storage</code>로 변하지 않는 통과 될 수 있습니다.</p>
<h3 id="limits">제한</h3>
<p><code>@fastify/multipart</code>은 Multer보다 엄격한 파일 크기로 기본값을 적용합니다. 다르게 구성되지 않은 경우, 최대 파일 크기 (<code>fileSize</code>)는 <code>bodyLimit</code> (1 MiB by default)의 Fastify입니다. Multer는 제한하지 않습니다. <code>parts</code> (<code>parts</code>)의 최대 수는 NestJS v12.5 이후 Multer와 1000입니다. 더 큰 파일은 <code>413 File too large</code> 응답으로 거부됩니다. 이 제한을 올릴 수 있습니다.</p>
<ul>
<li>단일 경로의 경우, <code>limits</code> 인터셉터의 옵션</li>
<li><code>MultipartModule.register()</code> 또는 <code>registerAsync()</code>와 함께 모듈</li>
<li>전체 애플리케이션에 대한 <code>multipart</code> 옵션과 함께 <code>FastifyAdapter</code>, 플러그인 자체에 옵션을 전달:</li>
</ul>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({
    multipart: { limits: { fileSize: 10 * 1024 * 1024 } },
  }),
);</code></pre>
<p>경로에 설정된 제한은 키로 <code>MultipartModule</code> 키로 설정된 것을 병합하고, 두 모두는 애플리케이션 전체적인 것들을 병합합니다. 예외는 <code>fieldNameSize</code>, <code>fieldNestingDepth</code>, <code>fieldArrayIndexLimit</code> 및 <code>jsonFieldsSize</code>입니다. 인터셉터는 플러그인 옵션에서 읽지 않습니다. - 경로 또는 <code>MultipartModule</code>로 설정하십시오.</p>
<p><code>application/json</code> 콘텐츠 유형이 파싱 된 텍스트 필드 (물터의 차이를 참조). NestJS v12.5로 시작하면, 해당 필드의 JSON 텍스트는 총 요청에 따라 1 MiB로 제한됩니다 (기본 Fastify <code>bodyLimit</code>)와 같은 요청은 <code>400 JSON field values too large</code>로 거부됩니다. <code>limits.jsonFieldsSize</code>로 올려 놓거나 <code>Infinity</code>로 설정하여 제한을 들 수 있습니다. <a href="#/http/file-upload#differences-from-multer">↗ Differences from Multer</a></p>
<h3 id="plugin-registration">플러그인 등록</h3>
<p><code>FastifyAdapter</code>의 <code>multipart</code> 옵션은 <code>@fastify/multipart</code> 플러그인이 등록되는 방법을 제어합니다.</p>
<ul>
<li>set (default): 어댑터는 업로드 인터셉터가 사용되었을 때 플러그인을 등록하지 않습니다. 이미 등록되지 않은 경우</li>
<li>옵션 객체 (<code>FastifyMultipartOptions</code>, e.g., <code>limits</code>) : 어댑터는 애플리케이션이 초기화 될 때이 옵션과 플러그인을 등록합니다.</li>
<li><code>true</code>: 위와 동일, 플러그인의 기본 옵션</li>
<li><code>false</code>: 어댑터는 플러그인을 등록하지 않고 다른 라이브러리와 함께 멀티 파트 요청을 등록하거나 ( 업로드 인터셉터는 <code>@fastify/multipart</code>를 필요로하며, 애플리케이션은 등록되지 않은 경우 시작하지 못합니다)</li>
</ul>
<p>업로드 인터셉터가 의존성 주입 시스템 밖에 즉시 전달될 때 <code>true</code> (또는 옵션 객체를 전달) 옵션을 설정하면, 예를 들어 <code>new (FileInterceptor('file'))()</code>는 <code>app.useGlobalInterceptors()</code>로 전달됩니다. 자동 등록을 트리거하지 않습니다. 이 플러그인이 더 이상 해당 지점에 등록할 수 없기 때문에, 플러그인이 시작된 후 로드된 게으른 로드 모듈에서만 사용할 수 있습니다. <a href="#/fundamentals/lazy-loading-modules">↗ lazy-loaded modules</a></p>
<p>플러그인을 등록하려면 <code>app.register()</code>, <code>app.init()</code> 전후 또는 app.init로 전달하십시오. 어댑터는이 등록을 통해, 그래서 플러그인은 한 번만 등록하고, 옵션은 멀티 파트 옵션을 통해 전달 한 번에 우선 순위를 잡습니다.</p>
<pre data-lang="typescript"><code>import multipart from '@fastify/multipart';

const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
);
await app.register(multipart, { limits: { fileSize: 10 * 1024 * 1024 } });</code></pre>
<blockquote>
<p><code>@fastify/multipart</code>을 Fastify 인스턴스(<code>app.getHttpAdapter().getInstance().register(multipart)</code>)에 직접 등록하거나 <code>app.register()</code>로 동적 <code>import()</code>를 전달하거나 <code>app.init()</code> 이전에만 작동하며 <code>app.listen()</code> 통화가 됩니다. 그 후, 어댑터는 이미 업로드 인터셉터에 대한 플러그인을 등록하고 <code>FST_ERR_DEC_ALREADY_PRESENT</code> 오류로 Fastify가 실패했습니다. <code>app.register(multipart)</code> 또는 <code>multipart</code> 옵션을 대신 사용하거나 <code>false</code>에 옵션을 설정하여 플러그인을 관리하십시오.</p>
</blockquote>
<h3 id="streaming-uploads">스트리밍 업로드</h3>
<p>인터셉터는 라우트 핸들러가 실행하기 전에 모든 파일 (메모리 또는 디스크에서)를 저장하는 것을 설명했습니다. 대신에 도착한 파일로 처리하려면, 예를 들어, 최종 목적지에 큰 업로드를 파이프하기 위해 <code>FileStreamInterceptor()</code>을 사용합니다. 파일 및 옵션 객체를 보유하는 필드의 이름이 걸립니다 (<code>dest</code> 및 <code>storage</code>)를 제외하고 다른 인터셉터와 동일, 라우트 핸들러 <code>stream</code> 속성으로 파일을 처리하는 <code>buffer</code>:</p>
<pre data-lang="typescript"><code>import { randomUUID } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import {
  FileStreamInterceptor,
  MultipartFileStream,
} from '@nestjs/platform-fastify/multipart';

@Post('upload')
@UseInterceptors(
  FileStreamInterceptor('file', { limits: { fileSize: 1024 * 1024 * 1024 } }),
)
async uploadFile(@UploadedFile() file: MultipartFileStream, @Body() body) {
  const path = join('uploads', randomUUID());
  await pipeline(file.stream, createWriteStream(path));
  return { originalname: file.originalname, path, body };
}</code></pre>
<p>파일이 결코 버퍼되지 않기 때문에, 몇 가지 규칙이 적용됩니다.</p>
<ul>
<li>텍스트 필드는 형식의 파일을 미리해야 합니다. 파일을 따르는 부분이 파싱되지 않는 동안 <code>req.body</code> (<code>@Body()</code>)에서 사용할 수 있기 전에 전송 된 것들.</li>
<li>한 파일만 허용됩니다. 주어진 필드에. 다른 필드의 파일은 <code>400 Unexpected file field</code> 응답으로 요청을 실패.</li>
<li>파일 크기는 전면을 알려지지 않습니다. <code>MaxFileSizeValidator</code>은 적용되지 않으며 <code>FileTypeValidator</code>의 마술 번호 체크는 없습니다 (<code>true</code>에 <code>skipMagicNumbersValidation</code> 옵션을 설치하여 클라이언트를 보호 된 mime 유형 만 비교하십시오). <code>fileSize</code> 한계는 여전히 시행됩니다. 일단 초과되면 <code>PayloadTooLargeException</code>의 스트림 오류가 있습니다.</li>
<li>handler는 어떤 경로가 읽지 않은 것은 응답이 전송되기 전에 무시됩니다, 그래서 클라이언트가 업로드를 완료 할 수 있습니다. 핸들러가 <code>StreamableFile</code> ( 업로드 할 수 있음)를 반환하면 업로드의 나머지는 응답이 대신 전송 된 한 번 불멸됩니다. 이 이유에 대해, 업로드보다 다른 <code>StreamableFile</code>과 반응하는 핸들러는 업로드를 먼저 읽어야합니다 - 그렇지 않으면 살아있지 않은 연결에 업로드 된 클라이언트는 <code>EPIPE</code> 또는 <code>ECONNRESET</code> 오류로 실패 할 수 있습니다.</li>
</ul>
<h3 id="differences-from-multer">Multer의 차이</h3>
<p>기본 제한 외에도 Fastify 인터셉터는 다음과 같은 방법으로 Multer와 다릅니다. <a href="#/http/file-upload#limits">↗ default limits</a></p>
<ul>
<li>정확히 <code>fieldSize</code> 바이트의 텍스트 필드는 허용되지만 Multer가 거부합니다.</li>
<li>프로토타입(건축자, 또는 <code>__proto__</code>, <code>constructor</code> 또는 프로토타입 세그먼트와 함께 이름을 변경할 수 있는 필드명은 사용자[건축자]와 같은 요청을 400 Invalid 필드 이름 응답으로 실패합니다. Multer는 그들을 받아들입니다.</li>
<li><code>Content-Type: application/json</code> 헤더가 파싱된 텍스트 필드는 <code>400</code> 응답(<code>@fastify/multipart</code> 기능)을 사용하여 요청을 실패합니다. Malformed 부분 헤더 라인은 무시되며, Multer는 <code>400</code> 응답을 요청하지 않습니다.</li>
<li><code>fileFilter</code> 기능 및 저장 엔진은 Express 대신 Fastify 요청을받습니다.</li>
<li><code>attachFieldsToBody</code> 플러그인 옵션은 지원되지 않습니다., 그것은 interceptors 실행하기 전에 요청 몸을 소비.</li>
<li>Multer의 <code>highWaterMark</code>, <code>fileHwm</code>, <code>defCharset</code> 및 <code>streamHandler</code> 옵션은 인터셉터에 의해 지원되지 않습니다.</li>
</ul>
<h2 id="example">예제</h2>
<p>파일 업로드의 작업 예는 여기에서 볼 수 있습니다. <a href="https://github.com/nestjs/nest/tree/master/sample/29-file-upload">↗ here</a></p>
<h2 id="streaming-files">스트리밍 파일</h2>
<p>라우트 핸들러에서 파일을 보내려면, 당신은 응답 객체로 스트림을 파이프 할 수 있습니다:</p>
<pre data-lang="typescript"><code>@Controller('file')
export class FileController {
  @Get()
  getFile(@Res() res: Response) {
    const file = createReadStream(join(process.cwd(), 'package.json'));
    file.pipe(res);
  }
}</code></pre>
<p>이 접근법으로 핸들러는 응답을 넘겨, 그래서 포스트 제어기 인터셉터 논리는 더 이상 실행되지 않습니다. 대신 <code>StreamableFile</code> 인스턴스를 반환하고 Nest 파이프를 응답으로합니다. LLM의 토큰과 같은 파일이 아닌 콘텐츠에 대한 스트리밍 응답을 참조하십시오. <a href="#/interceptors">↗ interceptor</a> <a href="#/http/streaming-responses">↗ 응답 스트리밍</a></p>
<blockquote>
<p>참고 스트리밍 파일은 HTTP 애플리케이션에 적용됩니다. 아래 예로는 GraphQL 또는 microservice 애플리케이션에 적용되지 않습니다.</p>
</blockquote>
<h3 id="streamable-file-class">Streamable 파일 클래스</h3>
<p><code>StreamableFile</code>은 전송되는 내용을 보유합니다. <code>Readable</code> 스트림 또는 <code>Uint8Array</code> (<code>Buffer</code> 포함) 중 하나를 허용합니다. 다음 예제는 JSON 응답 대신 <code>package.json</code> 파일을 반환합니다. 동일한 접근법은 이미지, 문서 및 다른 파일 유형에 대해 작동합니다.</p>
<pre data-lang="typescript"><code>import { Controller, Get, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'node:fs';
import { join } from 'node:path';

@Controller('file')
export class FileController {
  @Get()
  getFile(): StreamableFile {
    const file = createReadStream(join(process.cwd(), 'package.json'));
    return new StreamableFile(file);
  }
}</code></pre>
<blockquote>
<p><code>StreamableFile</code> 클래스는 <code>@nestjs/common</code> 패키지에서 내보내기됩니다.</p>
</blockquote>
<p><code>ClassSerializerInterceptor</code> 또는 <code>StandardSchemaSerializerInterceptor</code> 직렬화 <code>StreamableFile</code> 응답을 네이터. <a href="#/application/serialization">↗ serializes</a></p>
<h3 id="response-headers">응답 헤더</h3>
<p>기본적으로 <code>Content-Type</code> 응답 헤더는 <code>application/octet-stream</code>입니다. 변경하려면 <code>Content-Disposition</code> 및 <code>Content-Length</code> 헤더를 설정하려면 <code>type</code>, <code>disposition</code> 및 <code>length</code> 옵션이 <code>StreamableFile</code> 생성기로 전달합니다.</p>
<pre data-lang="typescript"><code>@Get()
getFile(): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'package.json'));
  return new StreamableFile(file, {
    type: 'application/json',
    disposition: 'attachment; filename="package.json"',
  });
}</code></pre>
<p>content가 <code>Uint8Array</code>일 때, 크기에 길이 기본값이 있습니다. 스트림을 위해 크기를 미리 알면 길이를 설정하십시오.</p>
<p>정적 값이있는 헤더는 <a href="#/controllers#response-headers">@Header()</a> 데코레이터로 설정할 수 있습니다.</p>
<pre data-lang="typescript"><code>@Get()
@Header('Content-Type', 'application/json')
@Header('Content-Disposition', 'attachment; filename="package.json"')
getFile(): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'package.json'));
  return new StreamableFile(file);
}</code></pre>
<p>실행 시간에 헤더를 컴파일하려면 <code>passthrough</code> 활성화와 응답 객체를 주입하므로 Nest는 여전히 <code>StreamableFile</code>를 반환합니다.</p>
<pre data-lang="typescript"><code>import type { Response } from 'express';

@Get()
getFile(@Res({ passthrough: true }) res: Response): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'package.json'));
  res.set({
    'Content-Type': 'application/json',
    'Content-Disposition': 'attachment; filename="package.json"',
  });
  return new StreamableFile(file);
}</code></pre>
<h3 id="stream-errors">스트림 오류</h3>
<p>Express 어댑터를 사용하면 스트림이 전송되기 전에 오류를 방출하면 클라이언트는 <code>400 Bad Request</code> 응답을받습니다. 오류가 기록됩니다. NestJS v12.2로 시작하면 응답 몸이 더 이상 오류 메시지를 포함하지 않습니다. 이는 파일의 경로가 포함될 수 있습니다. 이미 전송된 데이터가 있다면 응답이 종료됩니다. 이 행동을 사용자 정의하려면 핸들러를 <code>setErrorHandler()</code> 방법로 전달하십시오.</p>
<pre data-lang="typescript"><code>@Get()
getReport(): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'report.pdf'));
  return new StreamableFile(file).setErrorHandler((err, res) =&gt; {
    if (res.headersSent) {
      res.end();
      return;
    }
    res.statusCode = 404;
    res.send('Report not found');
  });
}</code></pre>
<p><code>setErrorLogger()</code> 방법은 오류를 로그 하는 함수를 대체합니다. 그 기본 오류 핸들러 답변과 그 응답 스트림은 파일이 기록되는 동안 방출됩니다.</p>
<blockquote>
<p>오류 핸들러와 오류 로그는 Express 및 Node 어댑터에 적용됩니다. Fastify 어댑터를 사용하면 예외 레이어에 의해 처리되므로 기본적으로 클라이언트는 <code>500 Internal Server Error</code> 응답을받습니다. <a href="#/exception-filters">↗ exceptions layer</a></p>
</blockquote>
<h3 id="cross-platform-support">Cross-platform 지원</h3>
<p>Fastify는 <code>stream.pipe(res)</code>없이 스트림을 보낼 수 있으므로 <code>StreamableFile</code> 클래스를 Fastify는 엄격하게 필요하지 않습니다. 하지만 Nest는 <code>StreamableFile</code>를 플랫폼에서 지원하므로 Express와 Fastify 사이를 전환하면 변경되지 않는 코드를 반환합니다.</p>
`,
  en: `<p>This chapter covers files in both directions: receiving files that clients upload, and <a href="#/http/file-upload#streaming-files">streaming files</a> back to clients.</p>
<blockquote>
<p><strong>Hint</strong> For a complete upload service with type and size checks, S3 storage, quotas and expiring links, follow <a href="#/tutorials/file-uploads">Build a file upload service in Node.js</a>.</p>
</blockquote>
<p>To handle file uploads, Nest provides a built-in module based on the <a href="https://github.com/expressjs/multer">multer</a> middleware package for Express. Multer handles data posted in the <code>multipart/form-data</code> format, which is primarily used to upload files with an HTTP <code>POST</code> request. The module is fully configurable, so you can adjust its behavior to your application's requirements.</p>
<blockquote>
<p><strong>Warning</strong> Multer cannot process data that is not in the <code>multipart/form-data</code> format.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> If your application runs on the <code>FastifyAdapter</code>, the same interceptors are available from the <code>@nestjs/platform-fastify</code> package, backed by <a href="https://github.com/fastify/fastify-multipart">@fastify/multipart</a> instead of Multer, and the decorators and pipes described in this chapter work unchanged. Only the import path changes - see the <a href="#/http/file-upload#fastify">Fastify</a> section below.</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> If your application runs on the <code>NodeAdapter</code>, import the interceptors and <code>MulterModule</code> from <code>@nestjs/platform-node</code> instead of <code>@nestjs/platform-express</code>. They are the same Multer-based interceptors, so everything in this chapter applies unchanged.</p>
</blockquote>
<p>For type safety, install the Multer type definitions:</p>
<pre data-lang="shell"><code>$ npm i -D @types/multer</code></pre>
<p>With this package installed, you can use the <code>Express.Multer.File</code> type (import the <code>Express</code> namespace with <code>import { Express } from 'express'</code>).</p>
<h2 id="basic-example">Basic example</h2>
<p>To upload a single file, bind the <code>FileInterceptor()</code> interceptor to the route handler and extract the file from the request with the <code>@UploadedFile()</code> decorator.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FileInterceptor('file'))
uploadFile(@UploadedFile() file: Express.Multer.File) {
  console.log(file);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@UseInterceptors(FileInterceptor('file'))
@Bind(UploadedFile())
uploadFile(file) {
  console.log(file);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>FileInterceptor()</code> decorator is exported from the <code>@nestjs/platform-express</code> package. The <code>@UploadedFile()</code> decorator is exported from <code>@nestjs/common</code>.</p>
</blockquote>
<p>The <code>FileInterceptor()</code> decorator takes two arguments:</p>
<ul>
<li><code>fieldName</code>: the name of the HTML form field that holds the file</li>
<li><code>options</code>: an optional object of type <code>MulterOptions</code>. This is the same object the Multer constructor accepts (see the <a href="https://github.com/expressjs/multer#multeropts">Multer options</a>).</li>
</ul>
<blockquote>
<p><strong>Warning</strong> <code>FileInterceptor()</code> may not be compatible with third party cloud providers like Google Firebase or others.</p>
</blockquote>
<h2 id="file-validation">File validation</h2>
<p>You will often want to validate incoming file metadata, such as the file size or MIME type. To do so, create a <a href="#/pipes">pipe</a> and bind it to the parameter decorated with <code>@UploadedFile()</code>. The following example implements a basic file size validation pipe:</p>
<pre data-lang="typescript"><code>import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';

@Injectable()
export class FileSizeValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    // "value" is an object containing the file's attributes and metadata
    const oneKb = 1000;
    return value.size &lt; oneKb;
  }
}</code></pre>
<p>Use it together with the <code>FileInterceptor</code> as follows:</p>
<pre data-lang="typescript"><code>@Post('file')
@UseInterceptors(FileInterceptor('file'))
uploadFileAndValidate(@UploadedFile(
  new FileSizeValidationPipe(),
  // other pipes can be added here
) file: Express.Multer.File, ) {
  return file;
}</code></pre>
<p>For common cases, Nest provides a built-in pipe, <code>ParseFilePipe</code>, which also standardizes how new file validations are added:</p>
<pre data-lang="typescript"><code>@Post('file')
uploadFileAndPassValidation(
  @Body() body: SampleDto,
  @UploadedFile(
    new ParseFilePipe({
      validators: [
        // ... Set of file validator instances here
      ]
    })
  )
  file: Express.Multer.File,
) {
  return {
    body,
    file: file.buffer.toString(),
  };
}</code></pre>
<p><code>ParseFilePipe</code> requires an array of file validators to execute. The validator interface is described below. The pipe also accepts two <strong>optional</strong> options:</p>
<table>
<tr>
<td><code>errorHttpStatusCode</code></td>
<td>The HTTP status code to be thrown in case <b>any</b> validator fails. Default is <code>400</code> (BAD REQUEST)</td>
</tr>
<tr>
<td><code>exceptionFactory</code></td>
<td>A factory which receives the error message and returns an error.</td>
</tr>
</table>
<p>Validators used by this pipe are either built-in implementations or your own subclasses of the abstract <code>FileValidator</code> class:</p>
<pre data-lang="typescript"><code>export abstract class FileValidator&lt;TValidationOptions = Record&lt;string, any&gt;&gt; {
  constructor(protected readonly validationOptions: TValidationOptions) {}

  /**
   * Indicates if this file should be considered valid, according to the options passed in the constructor.
   * @param file the file from the request object
   */
  abstract isValid(file?: any): boolean | Promise&lt;boolean&gt;;

  /**
   * Builds an error message in case the validation fails.
   * @param file the file from the request object
   */
  abstract buildErrorMessage(file: any): string;
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>isValid()</code> method can be asynchronous. For type safety, type the <code>file</code> parameter as <code>Express.Multer.File</code> when you use Express (the default HTTP adapter).</p>
</blockquote>
<p>A <code>FileValidator</code> receives the file object and validates it according to the options passed to its constructor. Nest provides two built-in implementations:</p>
<ul>
<li><code>MaxFileSizeValidator</code> checks that the file's size is less than the provided value, in bytes.</li>
<li><code>FileTypeValidator</code> checks that the file's MIME type matches the given string or regular expression. By default, it determines the MIME type from the file content's <a href="https://www.ibm.com/support/pages/what-magic-number">magic number</a>.</li>
</ul>
<p>The following snippet uses both validators with <code>ParseFilePipe</code>:</p>
<pre data-lang="typescript"><code>@UploadedFile(
  new ParseFilePipe({
    validators: [
      new MaxFileSizeValidator({ maxSize: 1000 }),
      new FileTypeValidator({ fileType: 'image/jpeg' }),
    ],
  }),
)
file: Express.Multer.File,</code></pre>
<blockquote>
<p><strong>Warning</strong> <code>FileTypeValidator</code> checks the start of the file only. Unless you set <code>overrideMimeType: true</code>, which replaces <code>file.mimetype</code> with the detected type, <code>file.mimetype</code> and <code>file.originalname</code> still come from the client. A file can also be a valid image and valid HTML at once, so when you serve uploads, generate the file name yourself and send <code>X-Content-Type-Options: nosniff</code> (see <a href="#/application/file-storage">File storage</a>).</p>
</blockquote>
<blockquote>
<p><strong>Hint</strong> If the list of validators grows long, define the array in a separate file and import it as a named constant, such as <code>fileValidators</code>.</p>
</blockquote>
<p>Alternatively, compose the validators with the <code>ParseFilePipeBuilder</code> class. The builder instantiates each validator for you, so you pass only their options:</p>
<pre data-lang="typescript"><code>@UploadedFile(
  new ParseFilePipeBuilder()
    .addFileTypeValidator({
      fileType: 'jpeg',
    })
    .addMaxSizeValidator({
      maxSize: 1000
    })
    .build({
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY
    }),
)
file: Express.Multer.File,</code></pre>
<blockquote>
<p><strong>Hint</strong> A file is required by default. To make it optional, pass <code>fileIsRequired: false</code> in the options of the <code>build()</code> method (next to <code>errorHttpStatusCode</code>).</p>
</blockquote>
<h2 id="array-of-files">Array of files</h2>
<p>To upload an array of files identified by a single field name, use the <code>FilesInterceptor()</code> decorator (note the plural <strong>Files</strong> in its name). It takes three arguments:</p>
<ul>
<li><code>fieldName</code>: as described above</li>
<li><code>maxCount</code>: an optional maximum number of files to accept</li>
<li><code>options</code>: an optional <code>MulterOptions</code> object, as described above</li>
</ul>
<p>When using <code>FilesInterceptor()</code>, extract files from the <code>request</code> with the <code>@UploadedFiles()</code> decorator.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FilesInterceptor('files'))
uploadFile(@UploadedFiles() files: Array&lt;Express.Multer.File&gt;) {
  console.log(files);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@UseInterceptors(FilesInterceptor('files'))
@Bind(UploadedFiles())
uploadFile(files) {
  console.log(files);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>FilesInterceptor()</code> decorator is exported from the <code>@nestjs/platform-express</code> package. The <code>@UploadedFiles()</code> decorator is exported from <code>@nestjs/common</code>.</p>
</blockquote>
<h2 id="validating-an-array-of-files">Validating an array of files</h2>
<p>To validate an array of uploaded files, pass a pipe built with <code>ParseFilePipeBuilder</code> to the <code>@UploadedFiles()</code> decorator. The registered validators run against each file in the array.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FilesInterceptor('files', 5))
uploadFiles(
  @UploadedFiles(
    new ParseFilePipeBuilder()
      .addFileTypeValidator({
        fileType: /^image\\/(jpeg|png|gif)$/,
      })
      .addMaxSizeValidator({ maxSize: 5242880 })
      .build({
        errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      }),
  )
  files: Array&lt;Express.Multer.File&gt;,
) {
  console.log(files);
}</code></pre>
<h2 id="multiple-files">Multiple files</h2>
<p>To upload multiple files under different field names, use the <code>FileFieldsInterceptor()</code> decorator. It takes two arguments:</p>
<ul>
<li><code>uploadedFields</code>: an array of objects, each with a required <code>name</code> property (the field name) and an optional <code>maxCount</code> property</li>
<li><code>options</code>: an optional <code>MulterOptions</code> object, as described above</li>
</ul>
<p>When using <code>FileFieldsInterceptor()</code>, extract files from the <code>request</code> with the <code>@UploadedFiles()</code> decorator.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(FileFieldsInterceptor([
  { name: 'avatar', maxCount: 1 },
  { name: 'background', maxCount: 1 },
]))
uploadFile(@UploadedFiles() files: { avatar?: Express.Multer.File[], background?: Express.Multer.File[] }) {
  console.log(files);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@Bind(UploadedFiles())
@UseInterceptors(FileFieldsInterceptor([
  { name: 'avatar', maxCount: 1 },
  { name: 'background', maxCount: 1 },
]))
uploadFile(files) {
  console.log(files);
}</code></pre>
<h2 id="any-files">Any files</h2>
<p>To accept files under any field names, use the <code>AnyFilesInterceptor()</code> decorator. It accepts an optional <code>options</code> object, as described above.</p>
<p>When using <code>AnyFilesInterceptor()</code>, extract files from the <code>request</code> with the <code>@UploadedFiles()</code> decorator.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(AnyFilesInterceptor())
uploadFile(@UploadedFiles() files: Array&lt;Express.Multer.File&gt;) {
  console.log(files);
}</code></pre>
<pre data-lang="javascript"><code>@Post('upload')
@Bind(UploadedFiles())
@UseInterceptors(AnyFilesInterceptor())
uploadFile(files) {
  console.log(files);
}</code></pre>
<h2 id="no-files">No files</h2>
<p>To accept <code>multipart/form-data</code> without allowing file uploads, use the <code>NoFilesInterceptor</code>. It sets the multipart fields as properties of the request body. A request that contains files is rejected with a <code>BadRequestException</code>.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(NoFilesInterceptor())
handleMultiPartData(@Body() body) {
  console.log(body)
}</code></pre>
<h2 id="default-options">Default options</h2>
<p>You can pass Multer options to each file interceptor, as described above. To set default options instead, call the static <code>register()</code> method when you import the <code>MulterModule</code>. It accepts all <a href="https://github.com/expressjs/multer#multeropts">Multer options</a>.</p>
<pre data-lang="typescript"><code>MulterModule.register({
  dest: './upload',
});</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>MulterModule</code> class is exported from the <code>@nestjs/platform-express</code> package.</p>
</blockquote>
<p>Options passed to a file interceptor take precedence over these defaults. Starting with NestJS v12.0.4, the two <code>limits</code> objects are merged key by key, so a route that sets only <code>limits.fileSize</code> keeps a default such as <code>limits.files</code>. If one of them is a function, the interceptor's <code>limits</code> replaces the default one entirely. Starting with NestJS v12.5, a route option or limit that is <code>undefined</code> or <code>null</code>, such as a configuration value that isn't set, is left out, so the module's value is kept. To lift a module limit on one route, set it to <code>Infinity</code>.</p>
<h2 id="async-configuration">Async configuration</h2>
<p>To set <code>MulterModule</code> options asynchronously instead of statically, use the <code>registerAsync()</code> method. As with most dynamic modules, it supports several techniques for async configuration.</p>
<p>One technique is to use a factory function:</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  useFactory: () =&gt; ({
    dest: './upload',
  }),
});</code></pre>
<p>Like other <a href="#/fundamentals/custom-providers#factory-providers-usefactory">factory providers</a>, the factory function can be <code>async</code> and can inject dependencies through <code>inject</code>.</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) =&gt; ({
    dest: configService.get&lt;string&gt;('MULTER_DEST'),
  }),
  inject: [ConfigService],
});</code></pre>
<p>Alternatively, you can configure the <code>MulterModule</code> using a class instead of a factory, as shown below:</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  useClass: MulterConfigService,
});</code></pre>
<p>The construction above instantiates <code>MulterConfigService</code> inside <code>MulterModule</code> and calls its <code>createMulterOptions()</code> method to obtain the options object. For this to work, <code>MulterConfigService</code> must implement the <code>MulterOptionsFactory</code> interface:</p>
<pre data-lang="typescript"><code>@Injectable()
class MulterConfigService implements MulterOptionsFactory {
  createMulterOptions(): MulterModuleOptions {
    return {
      dest: './upload',
    };
  }
}</code></pre>
<p>If you want to reuse an existing options provider instead of creating a private copy inside the <code>MulterModule</code>, use the <code>useExisting</code> syntax.</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  imports: [ConfigModule],
  useExisting: ConfigService,
});</code></pre>
<p>You can also pass <code>extraProviders</code> to the <code>registerAsync()</code> method. These providers are merged with the module's providers.</p>
<pre data-lang="typescript"><code>MulterModule.registerAsync({
  imports: [ConfigModule],
  useClass: ConfigService,
  extraProviders: [MyAdditionalProvider],
});</code></pre>
<p>This is useful when the factory function or the class constructor needs additional dependencies.</p>
<h2 id="memory-usage-and-storage">Memory usage and storage</h2>
<p>By default, Multer uses its in-memory storage engine (<code>memoryStorage()</code>): every uploaded file is read completely into memory and exposed as a <code>Buffer</code> on <code>file.buffer</code> before your route handler runs. This is convenient for small files (avatars or CSV imports), but each in-flight upload occupies as much memory as its size, so large files or many concurrent uploads can quickly exhaust the memory of your process.</p>
<blockquote>
<p><strong>Warning</strong> Multer does not limit the size of uploaded files by default. When you keep files in memory, always set <code>limits.fileSize</code>.</p>
</blockquote>
<h3 id="file-size-limit">File size limit</h3>
<p>Use the <code>limits</code> option to reject files that are too large. When a limit is exceeded, Nest responds with a <code>413 File too large</code> error (for <code>fileSize</code>) or <code>400 Bad Request</code> (for other limits, such as <code>files</code>) and the route handler is not called.</p>
<pre data-lang="typescript"><code>@Post('upload')
@UseInterceptors(
  FileInterceptor('file', {
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  }),
)
uploadFile(@UploadedFile() file: Express.Multer.File) {
  console.log(file.size);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Unlike <code>MaxFileSizeValidator</code>, which runs after the whole file has been received, <code>limits.fileSize</code> makes Multer stop storing the file and reject the request as soon as the limit is reached, so oversized files never fully reach memory or disk. See the <a href="https://github.com/expressjs/multer#limits">Multer limits</a> for the full list of options.</p>
</blockquote>
<p>Starting with NestJS v12.5, the number of parts in a request (text fields and files together, <code>limits.parts</code>) defaults to 1000, as on Fastify, and a request with more is rejected with <code>400 Too many parts</code>. This also caps a <code>limits.fields</code>, <code>limits.files</code> or <code>maxCount</code> above 1000, unless <code>limits.parts</code> is raised. Set it to <code>Infinity</code> to lift the limit.</p>
<h3 id="field-name-limits">Field name limits</h3>
<p>Field names such as <code>user[address][city]</code> or <code>tags[2]</code> build nested objects and arrays in the request body. Two limits bound them: <code>fieldNestingDepth</code>, the number of nesting levels (<code>a[b][c]</code> has 2), and <code>fieldArrayIndexLimit</code>, the highest array index (<code>tags[2]</code> uses index 2). A request that exceeds either one is rejected with a <code>400 Bad Request</code> response. They default to 5 and 1000 respectively (Multer leaves them unlimited), so that a single request cannot build an arbitrarily deep body or a huge array. Before NestJS v12.7, <code>fieldNestingDepth</code> defaulted to 32. Set a limit to <code>Infinity</code> to lift it.</p>
<h3 id="disk-storage">Disk storage</h3>
<p>To keep memory usage constant regardless of file size, write uploads to disk with the <code>diskStorage()</code> engine. Multer then streams each file to disk as it arrives, and the file object exposes <code>destination</code>, <code>filename</code> and <code>path</code> instead of <code>buffer</code>.</p>
<pre data-lang="typescript"><code>import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';
import { diskStorage } from 'multer';

@Post('upload')
@UseInterceptors(
  FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) =&gt; {
        cb(null, \`\${randomUUID()}\${extname(file.originalname)}\`);
      },
    }),
    limits: { fileSize: 1024 * 1024 * 1024 }, // 1 GB
  }),
)
uploadFile(@UploadedFile() file: Express.Multer.File) {
  console.log(file.path);
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>diskStorage()</code> and <code>memoryStorage()</code> functions are exported from the <code>multer</code> package. As a shorthand, pass <code>dest: './uploads'</code> to store files on disk under random names. If you pass a <code>destination</code> function instead of a string, you are responsible for creating the directory.</p>
</blockquote>
<p>To apply the same storage and limits to every file interceptor in a module, set them as <a href="#/http/file-upload#default-options">default options</a> or with <a href="#/http/file-upload#async-configuration">async configuration</a>.</p>
<p>Files stored on disk are not removed automatically once your route handler has run. Delete them (for example with <code>unlink()</code> from <code>fs/promises</code>) once you have processed them, including when processing fails. Starting with NestJS v12.2, if a pipe rejects the request (for example, because <code>ParseFilePipe</code> validation fails), the route handler does not run, and the stored files are removed once the error response has been sent.</p>
<h3 id="sending-files-to-external-storage">Sending files to external storage</h3>
<p>To store uploads in S3, Cloudflare R2 or another external store without buffering them in memory or writing a temporary file, use a storage engine that streams each file to its destination as it arrives. The <a href="#/application/file-storage"><code>@nestjs/storage</code></a> package provides one, <code>uploadToDisk()</code>, which you pass as the <code>storage</code> option of <code>FileInterceptor()</code>. See <a href="#/application/file-storage#upload-product-photos">Upload product photos</a>. Any other Multer <a href="https://github.com/expressjs/multer/blob/main/StorageEngine.md">storage engine</a> works the same way.</p>
<blockquote>
<p><strong>Hint</strong> On the <code>FastifyAdapter</code>, you can also receive the file as a stream inside the route handler with <code>FileStreamInterceptor()</code>. See <a href="#/http/file-upload#streaming-uploads">Streaming uploads</a>.</p>
</blockquote>
<h2 id="fastify">Fastify</h2>
<p>Starting with NestJS v12.1, applications running on the <code>FastifyAdapter</code> (see <a href="#/http/performance#fastify-adapter">Fastify adapter</a>) can handle file uploads with the same API, backed by the <a href="https://github.com/fastify/fastify-multipart">@fastify/multipart</a> plugin instead of Multer. The interceptors described in this chapter take the same arguments and options, populate the request in the same way, and fail with the same error responses, while <code>@UploadedFile()</code>, <code>@UploadedFiles()</code>, <code>ParseFilePipe</code>, <code>ParseFilePipeBuilder</code> and the built-in file validators work unchanged.</p>
<p>First, install the plugin:</p>
<pre data-lang="bash"><code>$ npm i @fastify/multipart</code></pre>
<p>There is no need to register it: the <code>FastifyAdapter</code> registers the plugin automatically as soon as your application uses one of the upload interceptors (in applications that don't, it is not registered at all). If the package is not installed, the application fails to start with an error naming it.</p>
<p>Next, import the interceptors from <code>@nestjs/platform-fastify/multipart</code> instead of <code>@nestjs/platform-express</code>. The rest of the controller stays the same, except that files are typed as <code>UploadedMultipartFile</code>:</p>
<pre data-lang="typescript"><code>import {
  Controller,
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  FileInterceptor,
  type UploadedMultipartFile,
} from '@nestjs/platform-fastify/multipart';

@Controller('files')
export class FilesController {
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1000 }),
          new FileTypeValidator({ fileType: 'image/png' }),
        ],
      }),
    )
    file: UploadedMultipartFile,
  ) {
    console.log(file);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> Everything exported from <code>@nestjs/platform-fastify/multipart</code> is also re-exported from the <code>@nestjs/platform-fastify</code> package root. The interceptors only work with the <code>FastifyAdapter</code>: with the <code>ExpressAdapter</code>, the application fails to start, so keep importing them from <code>@nestjs/platform-express</code> there.</p>
</blockquote>
<p>The table below maps the Express API to its Fastify counterpart:</p>
<table>
<thead>
<tr>
<th><code>@nestjs/platform-express</code></th>
<th><code>@nestjs/platform-fastify/multipart</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>FileInterceptor()</code>, <code>FilesInterceptor()</code>, <code>FileFieldsInterceptor()</code>, <code>AnyFilesInterceptor()</code>, <code>NoFilesInterceptor()</code></td>
<td>Same names, arguments and options</td>
</tr>
<tr>
<td><code>MulterOptions</code></td>
<td><code>MultipartOptions</code></td>
</tr>
<tr>
<td><code>MulterModule</code>, <code>MulterOptionsFactory</code>, <code>createMulterOptions()</code></td>
<td><code>MultipartModule</code>, <code>MultipartOptionsFactory</code>, <code>createMultipartOptions()</code></td>
</tr>
<tr>
<td><code>Express.Multer.File</code></td>
<td><code>UploadedMultipartFile</code></td>
</tr>
<tr>
<td><code>memoryStorage()</code> and <code>diskStorage()</code> from the <code>multer</code> package</td>
<td><code>memoryStorage()</code> and <code>diskStorage()</code></td>
</tr>
<tr>
<td>-</td>
<td><code>FileStreamInterceptor()</code> (see <a href="#/http/file-upload#streaming-uploads">Streaming uploads</a>)</td>
</tr>
</tbody></table>
<p>The interceptor options are the ones Multer accepts: <code>dest</code>, <code>storage</code>, <code>limits</code> (an object, or a function that receives the request and returns one), <code>fileFilter</code>, <code>preservePath</code> and <code>defParamCharset</code>. Uploaded files are exposed as <code>req.file</code> or <code>req.files</code> and text fields as <code>req.body</code>, exactly as with Multer. <code>UploadedMultipartFile</code> has the same shape as <code>Express.Multer.File</code>, so you don't need the <code>@types/multer</code> package.</p>
<p><code>MultipartModule</code> sets default options for the upload interceptors of the module that imports it, just like <code>MulterModule</code>. Its <code>registerAsync()</code> method accepts <code>useFactory</code> (with <code>imports</code> and <code>inject</code>), <code>useClass</code> and <code>useExisting</code>.</p>
<pre data-lang="typescript"><code>MultipartModule.register({
  dest: './upload',
});</code></pre>
<h3 id="storage">Storage</h3>
<p>As with Multer, files are kept in memory (in <code>file.buffer</code>) unless you set the <code>dest</code> or <code>storage</code> option. <code>dest</code> writes each file to the given folder under a random name, and the <code>diskStorage()</code> function lets you choose the folder and the file name. Disk storage sets <code>destination</code>, <code>filename</code> and <code>path</code> on the file instead of <code>buffer</code>.</p>
<pre data-lang="typescript"><code>import {
  diskStorage,
  FileInterceptor,
  type UploadedMultipartFile,
} from '@nestjs/platform-fastify/multipart';

@Post('upload')
@UseInterceptors(
  FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) =&gt;
        callback(null, \`\${Date.now()}-\${file.originalname}\`),
    }),
  }),
)
uploadFile(@UploadedFile() file: UploadedMultipartFile) {
  console.log(file.path);
}</code></pre>
<p>Storage engines follow Multer's storage engine contract (<code>_handleFile()</code> and <code>_removeFile()</code>), so Multer's own <code>multer.diskStorage()</code> and third-party Multer storage engines can be passed as <code>storage</code> unchanged.</p>
<h3 id="limits">Limits</h3>
<p><code>@fastify/multipart</code> applies a stricter file size default than Multer. Unless configured otherwise, the maximum file size (<code>fileSize</code>) is the Fastify <code>bodyLimit</code> (1 MiB by default), whereas Multer doesn't limit it. The maximum number of parts (<code>parts</code>) is 1000, as with Multer since NestJS v12.5. Larger files are rejected with a <code>413 File too large</code> response. You can raise these limits:</p>
<ul>
<li>for a single route, with the <code>limits</code> option of the interceptor</li>
<li>for a module, with <code>MultipartModule.register()</code> or <code>registerAsync()</code></li>
<li>for the whole application, with the <code>multipart</code> option of the <code>FastifyAdapter</code>, which passes options to the plugin itself:</li>
</ul>
<pre data-lang="typescript"><code>const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter({
    multipart: { limits: { fileSize: 10 * 1024 * 1024 } },
  }),
);</code></pre>
<p>Limits set on a route are merged over the ones set with <code>MultipartModule</code> key by key, and both are merged over the application-wide ones. The exceptions are <code>fieldNameSize</code>, <code>fieldNestingDepth</code>, <code>fieldArrayIndexLimit</code> and <code>jsonFieldsSize</code>, which the interceptors don't read from the plugin options - set them on the route or with <code>MultipartModule</code>.</p>
<p>Text fields sent with the <code>application/json</code> content type arrive parsed (see <a href="#/http/file-upload#differences-from-multer">Differences from Multer</a>). Starting with NestJS v12.5, the JSON text of such fields is limited to 1 MiB per request in total (the same as the default Fastify <code>bodyLimit</code>), and a request over it is rejected with <code>400 JSON field values too large</code>. Raise it with <code>limits.jsonFieldsSize</code>, or set it to <code>Infinity</code> to lift the limit.</p>
<h3 id="plugin-registration">Plugin registration</h3>
<p>The <code>multipart</code> option of the <code>FastifyAdapter</code> controls how the <code>@fastify/multipart</code> plugin is registered:</p>
<ul>
<li>not set (default): the adapter registers the plugin when an upload interceptor is used, unless it has been registered already</li>
<li>an options object (<code>FastifyMultipartOptions</code>, e.g., <code>limits</code>): the adapter registers the plugin with these options when the application initializes</li>
<li><code>true</code>: same as above, with the plugin's default options</li>
<li><code>false</code>: the adapter never registers the plugin, for applications that register it themselves or parse multipart requests with another library (the upload interceptors still require <code>@fastify/multipart</code>, and the application fails to start if it is not registered)</li>
</ul>
<p>Set the option to <code>true</code> (or pass an options object) when an upload interceptor is instantiated outside the dependency injection system, for example <code>new (FileInterceptor('file'))()</code> passed to <code>app.useGlobalInterceptors()</code>, as it doesn't trigger the automatic registration. The same applies when upload interceptors are only used in <a href="#/fundamentals/lazy-loading-modules">lazy-loaded modules</a> that are loaded after the application has started, since plugins can no longer be registered at that point.</p>
<p>If you prefer to register the plugin yourself, pass it to <code>app.register()</code>, either before or after <code>app.init()</code>. The adapter takes this registration over, so the plugin is registered only once, and your options take precedence over the ones passed through the <code>multipart</code> option:</p>
<pre data-lang="typescript"><code>import multipart from '@fastify/multipart';

const app = await NestFactory.create&lt;NestFastifyApplication&gt;(
  AppModule,
  new FastifyAdapter(),
);
await app.register(multipart, { limits: { fileSize: 10 * 1024 * 1024 } });</code></pre>
<blockquote>
<p><strong>Warning</strong> Registering <code>@fastify/multipart</code> directly on the Fastify instance (<code>app.getHttpAdapter().getInstance().register(multipart)</code>), or passing a dynamic <code>import()</code> of it to <code>app.register()</code>, only works before <code>app.init()</code> (which <code>app.listen()</code> calls for you). After that, the adapter has already registered the plugin for your upload interceptors, and Fastify fails with an <code>FST_ERR_DEC_ALREADY_PRESENT</code> error. Use <code>app.register(multipart)</code> or the <code>multipart</code> option instead, or set the option to <code>false</code> to manage the plugin yourself.</p>
</blockquote>
<h3 id="streaming-uploads">Streaming uploads</h3>
<p>The interceptors described so far store every file (in memory or on disk) before the route handler runs. To process a file as it arrives instead, for example to pipe a large upload to its final destination, use <code>FileStreamInterceptor()</code>, which is available on Fastify only. It takes the name of the field that holds the file and an optional options object (the same as for the other interceptors, except <code>dest</code> and <code>storage</code>), and hands the route handler a file with a <code>stream</code> property in place of <code>buffer</code>:</p>
<pre data-lang="typescript"><code>import { randomUUID } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import {
  FileStreamInterceptor,
  MultipartFileStream,
} from '@nestjs/platform-fastify/multipart';

@Post('upload')
@UseInterceptors(
  FileStreamInterceptor('file', { limits: { fileSize: 1024 * 1024 * 1024 } }),
)
async uploadFile(@UploadedFile() file: MultipartFileStream, @Body() body) {
  const path = join('uploads', randomUUID());
  await pipeline(file.stream, createWriteStream(path));
  return { originalname: file.originalname, path, body };
}</code></pre>
<p>Since the file is never buffered, a few rules apply:</p>
<ul>
<li>Text fields must precede the file in the form. The ones sent before it are available in <code>req.body</code> (<code>@Body()</code>), while the parts that follow the file are not parsed.</li>
<li>Only one file is accepted, in the given field. A file in any other field fails the request with a <code>400 Unexpected file field</code> response.</li>
<li>The file size is not known up front, so <code>MaxFileSizeValidator</code> doesn't apply, and neither does the magic number check of <code>FileTypeValidator</code> (set its <code>skipMagicNumbersValidation</code> option to <code>true</code> to compare the client-provided mime type only). The <code>fileSize</code> limit is still enforced: once it is exceeded, the stream errors with a <code>PayloadTooLargeException</code>.</li>
<li>Whatever the route handler leaves unread is discarded before the response is sent, so that the client can finish uploading. When the handler returns a <code>StreamableFile</code> (which may be the upload itself), the rest of the upload is discarded once the response has been sent instead. For this reason, a handler that responds with a <code>StreamableFile</code> of something other than the upload should read the upload first - otherwise, a client that is still uploading over a connection that is not kept alive may fail with an <code>EPIPE</code> or <code>ECONNRESET</code> error.</li>
</ul>
<h3 id="differences-from-multer">Differences from Multer</h3>
<p>Besides the <a href="#/http/file-upload#limits">default limits</a>, the Fastify interceptors differ from Multer in the following ways:</p>
<ul>
<li>A text field of exactly <code>fieldSize</code> bytes is accepted, while Multer rejects it.</li>
<li>Field names that could pollute a prototype (<code>constructor</code>, or names with a <code>__proto__</code>, <code>constructor</code> or <code>prototype</code> segment, such as <code>user[constructor]</code>) fail the request with a <code>400 Invalid field name</code> response. Multer accepts them.</li>
<li>Text fields sent with a <code>Content-Type: application/json</code> header arrive parsed, and invalid JSON fails the request with a <code>400</code> response (a <code>@fastify/multipart</code> feature). Malformed part header lines are ignored, whereas Multer fails the request with a <code>400</code> response.</li>
<li><code>fileFilter</code> functions and storage engines receive the Fastify request instead of the Express one.</li>
<li>The <code>attachFieldsToBody</code> plugin option is not supported, as it consumes the request body before the interceptors run.</li>
<li>Multer's <code>highWaterMark</code>, <code>fileHwm</code>, <code>defCharset</code> and <code>streamHandler</code> options are not supported by the interceptors.</li>
</ul>
<h2 id="example">Example</h2>
<p>A working example of file uploads is available <a href="https://github.com/nestjs/nest/tree/master/sample/29-file-upload">here</a>.</p>
<h2 id="streaming-files">Streaming files</h2>
<p>To send a file from a route handler, you could pipe a stream into the response object:</p>
<pre data-lang="typescript"><code>@Controller('file')
export class FileController {
  @Get()
  getFile(@Res() res: Response) {
    const file = createReadStream(join(process.cwd(), 'package.json'));
    file.pipe(res);
  }
}</code></pre>
<p>With this approach, the handler takes over the response, so post-controller <a href="#/interceptors">interceptor</a> logic no longer runs. Instead, return a <code>StreamableFile</code> instance, and Nest pipes it into the response for you. For content that isn't a file, such as the tokens of an LLM, see <a href="#/http/streaming-responses">Streaming responses</a>.</p>
<blockquote>
<p><strong>Note</strong> Streaming files applies to <strong>HTTP applications</strong>. The examples below do not apply to GraphQL or microservice applications.</p>
</blockquote>
<h3 id="streamable-file-class">Streamable file class</h3>
<p>A <code>StreamableFile</code> holds the content to be sent. Its constructor accepts either a <code>Readable</code> stream or a <code>Uint8Array</code> (including a <code>Buffer</code>). The following example returns the <code>package.json</code> file instead of a JSON response. The same approach works for images, documents, and any other file type:</p>
<pre data-lang="typescript"><code>import { Controller, Get, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'node:fs';
import { join } from 'node:path';

@Controller('file')
export class FileController {
  @Get()
  getFile(): StreamableFile {
    const file = createReadStream(join(process.cwd(), 'package.json'));
    return new StreamableFile(file);
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> The <code>StreamableFile</code> class is exported from the <code>@nestjs/common</code> package.</p>
</blockquote>
<p>Neither the <code>ClassSerializerInterceptor</code> nor the <code>StandardSchemaSerializerInterceptor</code> <a href="#/application/serialization">serializes</a> <code>StreamableFile</code> responses.</p>
<h3 id="response-headers">Response headers</h3>
<p>By default, the <code>Content-Type</code> response header is <code>application/octet-stream</code>. To change it, and to set the <code>Content-Disposition</code> and <code>Content-Length</code> headers, pass the <code>type</code>, <code>disposition</code>, and <code>length</code> options to the <code>StreamableFile</code> constructor:</p>
<pre data-lang="typescript"><code>@Get()
getFile(): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'package.json'));
  return new StreamableFile(file, {
    type: 'application/json',
    disposition: 'attachment; filename="package.json"',
  });
}</code></pre>
<p>When the content is a <code>Uint8Array</code>, <code>length</code> defaults to its size. For streams, set <code>length</code> yourself if you know the size in advance.</p>
<p>Headers with static values can also be set with the <a href="#/controllers#response-headers"><code>@Header()</code></a> decorator:</p>
<pre data-lang="typescript"><code>@Get()
@Header('Content-Type', 'application/json')
@Header('Content-Disposition', 'attachment; filename="package.json"')
getFile(): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'package.json'));
  return new StreamableFile(file);
}</code></pre>
<p>To compute headers at runtime, inject the response object with <code>passthrough</code> enabled, so that Nest still sends the returned <code>StreamableFile</code>:</p>
<pre data-lang="typescript"><code>import type { Response } from 'express';

@Get()
getFile(@Res({ passthrough: true }) res: Response): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'package.json'));
  res.set({
    'Content-Type': 'application/json',
    'Content-Disposition': 'attachment; filename="package.json"',
  });
  return new StreamableFile(file);
}</code></pre>
<h3 id="stream-errors">Stream errors</h3>
<p>With the Express adapter, if the stream emits an error before any data has been sent, the client receives a <code>400 Bad Request</code> response, and the error is logged. Starting with NestJS v12.2, the response body no longer contains the error message, which may include the path of the file. If data has already been sent, the response is ended. To customize this behavior, pass a handler to the <code>setErrorHandler()</code> method:</p>
<pre data-lang="typescript"><code>@Get()
getReport(): StreamableFile {
  const file = createReadStream(join(process.cwd(), 'report.pdf'));
  return new StreamableFile(file).setErrorHandler((err, res) =&gt; {
    if (res.headersSent) {
      res.end();
      return;
    }
    res.statusCode = 404;
    res.send('Report not found');
  });
}</code></pre>
<p>The <code>setErrorLogger()</code> method replaces the function that logs errors: those the default error handler answers, and those the response stream emits while the file is being written to it.</p>
<blockquote>
<p><strong>Note</strong> The error handler and the error logger apply to the Express and Node adapters. With the Fastify adapter, a stream error is handled by the <a href="#/exception-filters">exceptions layer</a>, so by default the client receives a <code>500 Internal Server Error</code> response.</p>
</blockquote>
<h3 id="cross-platform-support">Cross-platform support</h3>
<p>Fastify can send streams without <code>stream.pipe(res)</code>, so with Fastify the <code>StreamableFile</code> class is not strictly required. However, Nest supports <code>StreamableFile</code> on both platforms, so code that returns it works unchanged if you switch between Express and Fastify.</p>
`
})
