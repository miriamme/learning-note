registerDocument("/application/file-storage", {
  ko: `<p><code>@nestjs/storage</code>은 이름의 디스크에 파일을 유지 (국문 폴더, S3 또는 S3- 호환 저장소와 같은 R2) 한 API, 공개 및 서명 URL.</p>
<blockquote>
<p>이 패키지에 내장 된 전체 업로드 서비스를 위해 Node.js에서 파일 업로드 서비스를 따르십시오. <a href="#/tutorials/file-uploads">↗ Build a file upload service in Node.js</a></p>
</blockquote>
<p>고양이 음식과 공급을위한 온라인 상점은 세 가지 종류의 파일을 유지합니다. 상품 사진은 직원에 의해 업로드되며, 모든 사람에게 표시됩니다. 송장은 유료 고객만 PDF 파일로 다운로드 할 수 있습니다. 그리고 창고 팀 사진은 상점의 모바일 앱으로 제품으로 주문 API를 통과하지 않은 대형 사진을 업로드합니다.</p>
<p>개발에서, 이 모든 노트북에 폴더에서 작동해야 합니다. 프로덕션에서, 파일은 S3 또는 Cloudflare R2로 이동, API는 여러 인스턴스에서 실행하고 그들 중 아무도는 마지막 디스크가 있습니다. 저장하고 제공 하는 코드는 모두에서 동일 해야 합니다.</p>
<p><code>@nestjs/storage</code>은 각 파일이 이름, 디스크 및 그 모두를 위한 API를 라이브합니다: <code>put()</code>, <code>get()</code>, <code>list()</code>, <code>delete()</code>, 공개 URL 및 서명 URL. 로컬 디스크를 발송, AWS S3 및 S3- 호환 스토어와 함께 작동 하는 S3 디스크 (Cloudflare R2, MinIO, Backblaze B2), 그리고 테스트에 대 한 in-memory 디스크. AWS SDK가 없는 <code>fetch</code> 이상의 S3에 대해 이야기하고 <code>@nestjs/common</code> 및 <code>@nestjs/core</code>에서만 달려 있습니다.</p>
<p>그것은 파싱하지 않습니다. Express 및 <code>@nestjs/platform-fastify/multipart</code>에 대한 multer는 평소처럼 <code>FileInterceptor()</code>로 유지 유지. 이 패키지는 파일이 종료되는 곳이다: 그것은 디스크에 각 업로드를 스트레이트 스트림 저장 엔진을 제공합니다.</p>
<p>이 튜토리얼에서, 당신은:</p>
<ul>
<li>사진과 개인 디스크를 위한 공공 디스크를 구성합니다.</li>
<li>스트림 사진은 사진 디스크에 업로드, 유형과 크기가 모두 작성되기 전에 체크,</li>
<li>개인적으로 저장하고 5 분 후에 만료되는 다운로드 링크 밖으로 손,</li>
<li>모바일 앱 업로드 사진을 직접 저장하고 서명된 업로드 URL과 함께 업로드하십시오.</li>
<li>로컬 디스크에서 S3 또는 R2로 변환하여 구성만으로</li>
<li>in-memory 디스크에 대한 모든 것을 테스트합니다.</li>
</ul>
<h2 id="installation">설치</h2>
<p>시작하려면 필수 종속을 설치하십시오.</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/storage @nestjs/config</code></pre>
<h2 id="configure-the-disks">디스크를 구성합니다.</h2>
<p>앱은 두 개의 디스크를 필요로 합니다. <code>photos</code>은 누구나 볼 수 있는 제품 <code>photos</code>을 보유하고 있으므로 공개 URL이 있습니다. <code>private</code>는 청구서와 업로드를 보유하고 있지 않은 것은 아직 검사되지 않았으며 서명된 URL을 통해서만 가능합니다. 별도의 디스크에 공개 및 <code>private</code> 파일을 유지 (프로덕션에서 버킷을 교체) 실수로 파일을 공개하지 않습니다.</p>
<p>구성으로 시작, <code>@nestjs/config</code>에 대한 사용자 정의 구성 파일. <code>STORAGE_DRIVER</code>는 프로덕션에서 로컬 디스크 또는 S3를 선택할 것이다; 그 때, 모든 것이 지역이다: <a href="#/application/configuration#custom-configuration-files">↗ custom configuration file</a> <a href="#/application/file-storage#use-s3-or-r2-in-production">↗ in production</a></p>
<pre data-lang='typescript title="config/configuration.ts"'><code>export default () =&gt; ({
  appUrl: process.env.APP_URL ?? 'http://localhost:3000',
  storage: {
    // 'local' in development, 's3' in production (AWS S3, Cloudflare R2, MinIO...)
    driver: process.env.STORAGE_DRIVER ?? 'local',
    root: process.env.STORAGE_ROOT ?? 'storage',
    signingKey: process.env.STORAGE_SIGNING_KEY,
    s3: {
      endpoint: process.env.S3_ENDPOINT,
      region: process.env.S3_REGION ?? 'auto',
      photosBucket: process.env.S3_PHOTOS_BUCKET ?? 'store-photos',
      privateBucket: process.env.S3_PRIVATE_BUCKET ?? 'store-private',
      photosUrl: process.env.PHOTOS_CDN_URL,
    },
  },
});</code></pre>
<p>디스크는 공장 기능에 의해 그 구성에서 건축됩니다:</p>
<pre data-lang='typescript title="storage/storage.config"'><code>import { ConfigService } from '@nestjs/config';
import { LocalDisk, type StorageModuleOptions } from '@nestjs/storage';

export function createStorageOptions(config: ConfigService): StorageModuleOptions {
  const appUrl = config.getOrThrow&lt;string&gt;('appUrl');
  const root = config.getOrThrow&lt;string&gt;('storage.root');
  return {
    default: 'private',
    disks: {
      // Product photos: public, served by the app in development
      photos: new LocalDisk({ root: \`\${root}/photos\`, publicUrl: \`\${appUrl}/photos\` }),
      // Invoices and uploads in progress: only reachable through signed URLs
      private: new LocalDisk({
        root: \`\${root}/private\`,
        signedUrls: {
          baseUrl: \`\${appUrl}/files\`,
          keys: [config.getOrThrow&lt;string&gt;('storage.signingKey')],
        },
      }),
    },
  };
}</code></pre>
<p><code>LocalDisk</code>은 디렉터리에 파일을 유지하고, 시작시에 생성합니다. <code>publicUrl</code>는 파일을 공개적으로 가져올 수 있는 곳입니다: 사진 디스크의 <code>url(key)</code>는 URL을 다음과 같이 반환합니다. 개발에서, 앱 자체는 경로 (도보 제품 사진을 참조); 프로덕션에서, CDN은 것입니다. <a href="#/application/file-storage#upload-product-photos">↗ Upload product photos</a></p>
<p>로컬 디렉터리는 S3가 서명한 URL을 생성하지 못하므로, <code>signedUrls</code>과 함께 <code>signedUrl()</code>는 <code>baseUrl</code> 아래 URL을 반환하며, 앱이 검증하고 봉사하는 HMAC-SHA256에 서명했습니다. (개발중인 Serve 서명 URL 참조). <code>keys</code>는 <code>keys</code>보다 하나 더 걸립니다. 첫 번째 징후와 모든 것을 확인합니다. 그래서 새로운 것을 먼저 넣고 서명 한 링크가 만료되면 이전 한 번 제거하여 키를 회전 할 수 있습니다. 키는 적어도 32 자이어야한다. <a href="#/application/file-storage#serve-signed-urls-in-development">↗ Serve signed URLs in development</a></p>
<p><code>forRootAsync()</code>를 가진 단위를 등록하십시오, 그래서 공장은 <code>ConfigService</code>를 읽을 수 있습니다:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { StorageModule } from '@nestjs/storage';
import configuration from './config/configuration.js';
import { createStorageOptions } from './storage/storage.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    StorageModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createStorageOptions,
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>StorageModule</code>은 글로벌입니다. 서비스는 세 가지 방법으로 디스크를 주입합니다.</p>
<table>
<thead>
<tr>
<th>제품정보</th>
<th>너에게</th>
</tr>
</thead>
<tbody><tr>
<td><code>private readonly files: StorageDisk</code></td>
<td>기본 디스크, 여기에 <code>private</code></td>
</tr>
<tr>
<td><code>@InjectDisk('photos') private readonly photos: StorageDisk</code></td>
<td><code>photos</code>라는 디스크</td>
</tr>
<tr>
<td><code>private readonly storage: Storage</code></td>
<td>모든 디스크: <code>storage.disk('photos')</code>, 코드에 대 한 실행 시간에 디스크를 선택</td>
</tr>
</tbody></table>
<p>구성 실수는 시작시 애플리케이션을 중지합니다. <code>STORAGE_SIGNING_KEY</code>없이 <code>getOrThrow()</code>는 누락 된 키를보고; 짧은 하나와, 오류는 서명 키 적어도 32 문자가 있어야합니다. 같은 <code>default</code>에 대해 동일한 디스크를 이름, 그리고 디스크 이름을 주입하는 클래스는 구성을 제공합니다:</p>
<pre data-lang="text"><code>PhotosService injects the disk "photos" (@InjectDisk('photos')), but StorageModule has no disk by that name. Configured disks: private.</code></pre>
<h2 id="upload-product-photos">제품 사진을 업로드합니다.</h2>
<p>사진은 JPEG, PNG 또는 WebP 이미지가 최대 5 MiB일 수 있습니다. 아래 업로드 엔드 포인트와 모바일 업로드가 더 다운됩니다. <a href="#/application/file-storage#upload-straight-to-storage-from-the-mobile-app">↗ mobile uploads</a></p>
<pre data-lang='typescript title="products/photo-rules.ts"'><code>/** What a product photo may be, wherever it is uploaded from. */
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5 MiB
/** Every photo gets a new key, so browsers and the CDN may cache it forever. */
export const PHOTO_CACHE_CONTROL = 'public, max-age=31536000, immutable';</code></pre>
<p>업로드 엔드포인트는 <code>FileInterceptor()</code>을 <code>@nestjs/platform-express</code>에서 사용하며 업로드가 가능합니다. 차이는 <code>storage</code> 옵션입니다: <code>uploadToDisk()</code>는 메모리 또는 임시 폴더 대신 디스크에 파일을 스트림하는 multer <code>storage</code> 엔진입니다:</p>
<pre data-lang='typescript title="products/photos.controller"'><code>import { BadRequestException, Controller, Get, Param, Post, Req, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { InjectDisk, serveFile, StorageDisk, uploadToDisk, type StoredUpload } from '@nestjs/storage';
import type { Request, Response } from 'express';
import { MAX_PHOTO_SIZE, PHOTO_CACHE_CONTROL, PHOTO_TYPES } from './photo-rules.js';
import { PhotosService } from './photos.service.js';

@Controller()
export class PhotosController {
  constructor(
    private readonly photosService: PhotosService,
    @InjectDisk('photos') private readonly photos: StorageDisk,
  ) {}

  @Post('products/:id/photo')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: uploadToDisk({ disk: 'photos', contentTypes: PHOTO_TYPES, cacheControl: PHOTO_CACHE_CONTROL }),
      limits: { fileSize: MAX_PHOTO_SIZE, files: 1 },
    }),
  )
  upload(@Param('id') id: string, @UploadedFile() file: StoredUpload | undefined) {
    if (!file) {
      throw new BadRequestException('Attach the image as the "photo" field');
    }
    return this.photosService.replace(id, file.key);
  }

  // Development only: in production a CDN serves the photos bucket at \`publicUrl\`
  @Get('photos/:file')
  serve(@Param('file') file: string, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return serveFile(this.photos, file, { req, res, disposition: 'inline' });
  }
}</code></pre>
<p>핸들러가 실행되는 시간에, 사진은 저장됩니다. <code>uploadToDisk()</code>는 방법에 세 가지 일을했습니다.</p>
<ul>
<li><strong>그것은 어떤 파일이, 클라이언트가 말한다.</strong> 브라우저는 파일 이름에서 추측하는 유형을 보내고, 스크립트는 아무것도 보낼 수 있습니다, 그래서 <code>image/png</code>은 HTML 페이지 또는 SVG가 스크립트에있을 수 있습니다. 엔진은 스트림의 첫 바이트를 읽고, 서명 (JPEG, PNG, GIF, WebP, AVIF, HEIC 및 PDF의 유형이 내장되어 있습니다. 다른 형식은 자신의 발견자를 취하고 <code>contentTypes</code>에서 바이트가 작성되기 전에 <code>415</code>로 모든 것을 거부합니다. 저장된 내용 유형은 검출한 것, 결코 클라이언트의입니다. <a href="#/application/file-storage#accept-csv-and-other-text-formats">↗ other formats</a></li>
<li>부분적인 파일을 남기지 않고 크기 제한을 시행했습니다. multer는 <code>limits.fileSize</code>에서 읽는 것을 중지합니다. 엔진은 그 수신을 할 것을 요구하지 않습니다 : 요청은 <code>413 File too large</code>로 실패, 아무것도 저장되지 않으며, 파일이 교체되지 않습니다.</li>
<li><strong>그것은 열쇠를 선택했습니다.</strong> 기본적으로, 랜덤 UUID와 <code>2f1c0d6e-….png</code>과 같은 검출된 유형의 확장. 유일한 키 문제: 업로드는 다른 것을 덮지 않고, 캐시 된 사진은 stale을 결코 간다.</li>
</ul>
<p><code>@UploadedFile()</code>는 <code>StoredUpload</code>를 반환합니다: multer의 보통 필드 (<code>fieldname</code>, <code>originalname</code>, <code>mimetype</code>, <code>size</code>) 플러스 <code>key</code>, <code>disk</code>, <code>contentType</code> 및 <code>etag</code>. <code>mimetype</code>는 여전히 클라이언트의 주장입니다; <code>contentType</code>를 사용합니다.</p>
<blockquote>
<p><strong>Hint</strong> <code>ParseFilePipe</code> 및 검증자는 인터셉터 이후 실행되며, 스트림 파일이 이미 저장될 때 <code>FileTypeValidator</code>는 메모리에 파일이 바이트를 확인해야 합니다. <code>uploadToDisk()</code>로, 엔진에 있는 유형과 크기, 위와 같이. <code>@nestjs/platform-fastify/multipart</code>에서 <code>FileInterceptor</code>를 가져 오기 및 <code>@fastify/multipart</code> 등록; <code>uploadToDisk()</code> 모두와 동일합니다.</p>
</blockquote>
<p>제품은이 모양을 가지고 있으며, 애플리케이션의 <code>ProductsService</code>은 <code>findOne(id)</code>를 가지고있어 <code>NotFoundException</code>를 알 수없는 ID 및 <code>setPhoto(id, key)</code>로 던졌습니다.</p>
<pre data-lang='typescript title="products/product.ts"'><code>export interface Product {
  id: string;
  name: string;
  /** Price in cents */
  price: number;
  /** Where the photo lives on the \`photos\` disk */
  photoKey?: string;
}</code></pre>
<p>서비스는 새로운 사진을 기록하고 이전을 삭제합니다.</p>
<pre data-lang='typescript title="products/photos.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDisk, StorageDisk } from '@nestjs/storage';
import { ProductsService } from './products.service.js';

@Injectable()
export class PhotosService {
  constructor(
    private readonly productsService: ProductsService,
    @InjectDisk('photos') private readonly photos: StorageDisk,
  ) {}

  async replace(productId: string, key: string): Promise&lt;{ id: string; photoUrl: string }&gt; {
    let previous: string | undefined;
    try {
      previous = this.productsService.findOne(productId).photoKey;
      this.productsService.setPhoto(productId, key);
    } catch (error) {
      // The upload is already stored: don't leave it behind for a product that doesn't exist
      await this.photos.delete(key);
      throw error;
    }
    if (previous) {
      await this.photos.delete(previous);
    }
    return { id: productId, photoUrl: this.photos.url(key) };
  }
}</code></pre>
<p>개입자는 핸들러 전에 실행되므로 제품이 존재하지 않을 때도 파일이 저장됩니다. 서비스 삭제 그 경우, 뒤에 나판을 떠나는 잘못 된 ID를 유지. <code>url(key)</code>은 디스크의 <code>publicUrl</code>에서 공개 URL을 구축합니다.</p>
<p>Get photos/:file route은 개발중인 사진들을 제공합니다. <code>serveFile()</code>은 <code>Content-Type</code>, <code>Content-Length</code>, <code>ETag</code>, <code>Last-Modified</code>, <code>Cache-Control</code> 파일에 저장되어 있는 응답으로 디스크에서 파일을 스트리밍합니다. (이 경우, 공유 캐시는 하나의 사용자의), X-<code>Content-Type</code>-Options일 수 있는 파일을 절대 유지하지 않습니다. nosniff, 그래서 브라우저는 절대 두 번째로 구분하지 않습니다. SV-Disposition: HTML 파일에 대한 내용이 없는 경우, SV-file-file은 HTML 파일에 대한 이미지와 같은 형식을 전송할 수 있습니다. 그것은 <code>206</code>, <code>304</code>와 함께 if-None-Match, 그리고 <code>404</code>와 누락 된 파일과 범위 요청을 답변합니다.</p>
<p>기능 모듈을 등록하고 <code>AppModule</code>에서 <code>ProductsModule</code>을 가져 오기 :</p>
<pre data-lang='typescript title="products/products.module"'><code>import { Module } from '@nestjs/common';
import { PhotosController } from './photos.controller.js';
import { PhotosService } from './photos.service.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [PhotosController],
  providers: [ProductsService, PhotosService],
})
export class ProductsModule {}</code></pre>
<h3 id="accept-csv-and-other-text-formats">CSV 및 기타 텍스트 형식을 수락합니다.</h3>
<p>내장 감지는 고정 바이트로 포맷을 인식하여 시작한다. CSV 파일에는 그런 서명이 없습니다. 그래서 <code>contentTypes: ['text/csv']</code>은 <code>415</code>로 모든 CSV를 거부합니다. 그와 같은 형식을 위해 <code>detectContentType</code>를 통과 : 파일의 시작을 수신하고 유형을 반환하는 기능, 또는 <code>undefined</code> 그것을 인식하지 않는 경우.</p>
<p>스프레드 시트 내보내기을 업로드하여 직원 업데이트 가격. 앱은 헤더 행에 의해 하나를 인식 :</p>
<pre data-lang='typescript title="products/price-list.ts"'><code>/** The header row of a price list exported from the spreadsheet */
const PRICE_LIST_HEADER = 'sku,price';

/** Recognizes a price list by its first line. It doesn't check the rows. */
export function detectPriceList(bytes: Buffer): string | undefined {
  // Spreadsheet apps often start a UTF-8 export with a byte order mark: TextDecoder drops it
  const text = new TextDecoder().decode(bytes);
  const header = text.split(/\\r?\\n/, 1)[0];
  return header === PRICE_LIST_HEADER ? 'text/csv; charset=utf-8' : undefined;
}</code></pre>
<p>업로드 엔드포인트는 <code>text/csv</code>을 허용하고 <code>uploadToDisk()</code>에 기능을 전달합니다. 가격 목록은 개인 디스크로 이동하므로 아무도 줄을 아직 검사하지 않기 때문입니다.</p>
<pre data-lang='typescript title="products/price-lists.controller"'><code>@Post('products/price-lists')
@UseInterceptors(
  FileInterceptor('prices', {
    storage: uploadToDisk({
      disk: 'private',
      key: (file) =&gt; \`price-lists/\${randomUUID()}\${file.extension}\`,
      contentTypes: ['text/csv'],
      detectContentType: detectPriceList,
    }),
    limits: { fileSize: 1024 * 1024, files: 1 },
  }),
)
importPrices(@UploadedFile() file: StoredUpload | undefined) {
  if (!file) {
    throw new BadRequestException('Attach the price list as the "prices" field');
  }
  return this.priceListsService.import(file.key);
}</code></pre>
<ul>
<li><strong>내장 검출은 먼저 온다.</strong> 파일은 내장 형식 중 하나가되지 않을 때만 동작합니다. <code>prices.csv</code>에 이름을 붙인 PNG는 여전히 PNG로 감지되고 거부됩니다. 옵션으로 내보내기 <code>detectContentType()</code>  헬퍼를 통과하면 이미 랜을 확인하기 때문에 아무것도하지 않습니다.</li>
<li><strong>파일의 시작을 볼 수 있습니다.</strong> <code>bytes</code>은 첫 번째 4 KiB를 보유하거나 더 작을 때 전체 파일을 보유합니다. <code>contentTypeSampleBytes</code>를 1 바이트에서 64 키B (<code>detectContentType</code>)로 전체 번호로 설정하십시오. 두 번째 인수는 <code>originalname</code> 및 <code>mimetype</code>가 있지만 클라이언트의 주장이 아니라 <code>bytes</code>에서 결정합니다.</li>
<li><code>contentTypes</code>에 대해 반환하는 것은 무엇입니까? 타입은 매개 변수없이 비교됩니다 : 목록의 <code>text/csv</code>는 <code>text/csv; charset=utf-8</code>을 허용합니다. 함수가 <code>undefined</code>를 반환하거나 목록에서 사용하지 않는 타입이 되면, 업로드는 바이트가 쓰여지기 전에 <code>415</code>로 거부됩니다. <code>contentTypes</code>이 없다면, 반환된 타입이 허용되지 않고, 인식되지 않은 파일이 <code>application/octet-stream</code>로 저장됩니다.</li>
<li><strong>반환된 유형은 파일이 저장되고 함께 제공됩니다.</strong> 텍스트 형식의 charset 포함. 확장을 설정한다: <code>file.extension</code>은 <code>.csv</code>는 <code>key()</code> 위에, 그리고 기본 키는 너무 종료한다.</li>
<li><strong>그것은 async일 수 있습니다.</strong> 엔진은 약속을 기다립니다. 요청을 보유하므로 신속하게 해결해야 합니다. <code>undefined</code> 파일을 반환하면 던지는 것보다는 인식하지 못합니다. 오류는 요청에서 다른 곳에서 업로드하지 못하지만 <code>HttpException</code>는 <code>415</code> 대신 <code>500</code>이됩니다. 그래서 아무것도 반환하지만 문자열 또는 <code>undefined</code>.</li>
</ul>
<blockquote>
<p>경고 함수는 파일의 시작을 분류합니다. 파일이 유효하지 않습니다 : 올바른 헤더가있는 가격 목록은 그 후 아무것도 붙일 수 있습니다. <code>PriceListsService.import()</code>은 전체 파일을 읽을 수 있으며, 각 행을 확인하고 <code>file.key</code>를 삭제하면 목록이 거부될 때, 인터셉터가 실행한 모든 체크와 같이 삭제합니다.</p>
</blockquote>
<h2 id="keep-invoices-private">개인 청구서를 지키는 설명.</h2>
<p>송장은 처음 고객 요청을 생성하고 개인 디스크에 저장됩니다. 실제 앱은 라이브러리 또는 렌더링 서비스로 PDF를 렌더링합니다. 이 스탠드 인은 흐름을 따라 충분한 것입니다.</p>
<pre data-lang='typescript title="invoices/render-invoice.ts"'><code>import type { Order } from '../orders/order.interface.js';

const usd = (cents: number) =&gt; (cents / 100).toFixed(2);

/** A stand-in for a real PDF renderer (pdfkit, a headless browser, a rendering service). */
export function renderInvoice(order: Order): Buffer {
  const lines = order.items.map((item) =&gt; \`% \${item.quantity} x \${item.name}  \${usd(item.price)}\`);
  return Buffer.from(
    ['%PDF-1.7', \`% Invoice for \${order.id}\`, ...lines, \`% Total \${usd(order.total)} USD\`, '%%EOF', ''].join('\\n'),
  );
}</code></pre>
<p>이 서비스는 <code>ord_1000</code>를 지불하고 <code>ord_1001</code>가 한 번 청구서를 저장하고 서명 한 링크를 반환하는 애플리케이션의 <code>OrdersService</code>로 주문을 읽습니다.</p>
<pre data-lang='typescript title="invoices/invoices.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { StorageDisk } from '@nestjs/storage';
import { OrdersService } from '../orders/orders.service.js';
import { renderInvoice } from './render-invoice.js';

@Injectable()
export class InvoicesService {
  constructor(
    private readonly ordersService: OrdersService,
    // No name: the default disk, \`private\`
    private readonly storageDisk: StorageDisk,
  ) {}

  async downloadUrl(orderId: string) {
    const order = this.ordersService.findOne(orderId);
    if (order.status === 'pending') {
      throw new ConflictException(\`Order \${orderId} has not been paid yet\`);
    }
    const key = \`invoices/\${order.id}.pdf\`;
    if (!(await this.storageDisk.exists(key))) {
      await this.storageDisk.put(key, renderInvoice(order), {
        contentType: 'application/pdf',
        metadata: { orderId: order.id },
      });
    }
    const url = await this.storageDisk.signedUrl(key, {
      expiresIn: '5m',
      filename: \`invoice-\${order.id}.pdf\`,
    });
    return { url };
  }
}</code></pre>
<p><code>put()</code>은 <code>Buffer</code>, 문자열, <code>Uint8Array</code>, 노드 스트림, 웹 <code>ReadableStream</code>, 또는 바이트의 동기화가 가능합니다. 모든 디스크에서 쓰기는 원자입니다 : 독자는 오래된 파일이나 새로운 것을 볼 수 있으며, 아무도 절반이 아니라 뒤에 아무것도 사라지게합니다. <code>metadata</code>는 파일과 문자열 값을 저장합니다. <code>stat()</code> 및 <code>get()</code>은 그(것)들을 돌려줍니다.</p>
<p><code>LocalDisk</code>의 실패 파일 시스템 쓰기는 임시 파일을 제거하고 기존 파일을 보존합니다. 쓰기가 진행되지 않거나, 또는 지속된 크기는 바이트가 작성된 <code>put()</code>가 <code>StorageError</code>로 거부합니다.</p>
<p><code>signedUrl()</code>은 만료 될 때까지 다른 자격없이 작동되는 링크를 반환합니다. <code>expiresIn</code>는 지속 시간입니다: <code>'5m'</code>, <code>'1h'</code>, 또는 milliseconds, 기본으로 15 분 및 대부분의 7 일, S3의 한계. <code>filename</code>는 브라우저가 파일을 저장하는 이름을 설정합니다.</p>
<p>endpoint는 웹 페이지 또는 모바일 앱이 직접 열 수 있는 파일보다는 링크가 표시됩니다.</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Controller, Get, Param } from '@nestjs/common';
import { InvoicesService } from '../invoices/invoices.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get(':id/invoice')
  invoice(@Param('id') id: string) {
    return this.invoicesService.downloadUrl(id);
  }
}</code></pre>
<p><code>OrdersController</code>, <code>OrdersService</code> 및 <code>InvoicesService</code>을 <code>OrdersModule</code>로 등록하십시오. 실제 앱에서, 엔드포인트는 서명된 고객에 속한 것으로, 예를 들어, 권한 부여 튜토리얼에서 정책으로. 링크 자체는 체크가 필요하지 않습니다. 누구든지 만료 될 때까지 하나의 파일을 다운로드 할 수 있습니다. <a href="#/security/authorization">↗ authorization</a></p>
<h2 id="serve-signed-urls-in-development">개발에서 Serve 서명 URL</h2>
<p>로컬 디스크로, 앱 자체의 서명 링크 포인트, <code>http://localhost:3000/files?key=…&amp;expires=…&amp;signature=…</code>, 그래서 애플리케이션은 그것을 검증하고 봉사하는 경로가 필요합니다 :</p>
<pre data-lang='typescript title="files/files.controller"'><code>import { Controller, Get, Req, Res } from '@nestjs/common';
import { serveSignedUrl, StorageDisk } from '@nestjs/storage';
import type { Request, Response } from 'express';

/**
 * Serves the private disk's signed URLs when it is a local disk. With S3, the URLs point at
 * the bucket and this route answers 404.
 */
@Controller('files')
export class FilesController {
  constructor(private readonly storageDisk: StorageDisk) {}

  @Get()
  download(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return serveSignedUrl(this.storageDisk, { req, res });
  }
}</code></pre>
<p><code>serveSignedUrl()</code>은 서명, 만료 및 방법, 다음 <code>serveFile()</code>와 같은 답변을 확인하고 파일 이름과 연결이 서명되었습니다. 서명은 경로 (<code>baseUrl</code>), 키, 만료 및 파일 이름을 다룹니다. 따라서 그 중 어떤 것이 <code>403 Invalid signed URL</code>, 그것의 만료 과거 링크 <code>403 The signed URL has expired</code>이며, 하나의 디스크 경로에 발행 된 링크는 다른 사람에 의해 거부됩니다. 둘 다 동일한 서명 키를 사용할 때. 관리자를 다운로드하면 <code>Range</code> 요청이 큰 파일을 다시 시작할 수 있습니다.</p>
<p><code>FilesModule</code>의 컨트롤러를 등록하고 다른 기능과 함께 <code>AppModule</code>에서 가져 오기 :</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { StorageModule } from '@nestjs/storage';
import configuration from './config/configuration.js';
import { FilesModule } from './files/files.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { ProductsModule } from './products/products.module.js';
import { createStorageOptions } from './storage/storage.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    StorageModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createStorageOptions,
    }),
    ProductsModule,
    OrdersModule,
    FilesModule,
  ],
})
export class AppModule {}</code></pre>
<p>루트는 생산에 앱에 머물. 거기, 개인 디스크는 버킷에 서명 된 URL 포인트가있는 S3 디스크, 그래서 <code>serveSignedUrl()</code>은 봉사하고 <code>404</code> 답변 아무것도 없다.</p>
<h2 id="upload-straight-to-storage-from-the-mobile-app">모바일 앱에서 바로 저장하기</h2>
<p>모바일 앱으로 창고 팀 사진 제품. 사진은 크고, 휴대 전화는 종종 느린 연결에, 그래서 API를 통해 업로드 연결과 긴에 대한 요청을 보유 할 것입니다. 대신, 앱은 업로드 URL에 API를 요청하고 저장에 사진이 곧 전송되며 API를 수행 한 다음 다음과 같이 말합니다.</p>
<ol>
<li><code>POST /products/:id/photo/uploads</code> 사진의 유형과 크기가 서명된 업로드 URL을 반환합니다.</li>
<li>앱은 <code>PUT</code>과 같은 URL로 사진을 보냅니다.</li>
<li><code>PUT /products/:id/photo</code> 업로드의 키로 제품 사진을 만듭니다.</li>
</ol>
<p>업로드는 <code>incoming/</code> 아래 개인 디스크로 이동하여 API가 아직 보이지 않는 것처럼 보입니다. 체크 후 API 복사가 사진 디스크에 복사됩니다.</p>
<pre data-lang='typescript title="products/photos.service"'><code>@Injectable()
export class PhotosService {
  constructor(
    private readonly productsService: ProductsService,
    @InjectDisk('photos') private readonly photos: StorageDisk,
    @InjectDisk('private') private readonly uploads: StorageDisk,
  ) {}

  // ...

  async createUpload(productId: string, contentType: string, size: number) {
    this.productsService.findOne(productId);
    if (!PHOTO_TYPES.includes(contentType)) {
      throw new UnsupportedMediaTypeException(\`A photo must be one of: \${PHOTO_TYPES.join(', ')}\`);
    }
    if (!Number.isSafeInteger(size) || size &lt; 1 || size &gt; MAX_PHOTO_SIZE) {
      throw new BadRequestException(\`size must be between 1 and \${MAX_PHOTO_SIZE} bytes\`);
    }
    // Private until checked; the product id in the key ties the upload to this product
    const key = \`incoming/\${productId}/\${randomUUID()}\`;
    const upload = await this.uploads.signedUpload(key, { contentType, contentLength: size, expiresIn: '10m' });
    return { key, ...upload };
  }

  async completeUpload(productId: string, key: string) {
    this.productsService.findOne(productId);
    // Only keys this endpoint handed out for this product: never copy an arbitrary private
    // file (an invoice) to the public photos disk.
    const prefix = \`incoming/\${productId}/\`;
    if (typeof key !== 'string' || !key.startsWith(prefix) || !/^[0-9a-f-]{36}$/.test(key.slice(prefix.length))) {
      throw new BadRequestException('Unknown upload');
    }
    const file = await this.uploads.stat(key).catch((error: unknown) =&gt; {
      if (error instanceof StorageFileNotFoundError) {
        throw new BadRequestException('Upload the file first');
      }
      throw error;
    });
    if (file.size &gt; MAX_PHOTO_SIZE) {
      await this.uploads.delete(key);
      throw new PayloadTooLargeException('File too large');
    }
    // The client chose the Content-Type: check what the bytes are
    const head = await this.uploads.get(key, { range: { start: 0, end: 15 } });
    const type = detectContentType(await buffer(head.body));
    if (!type || !PHOTO_TYPES.includes(type)) {
      await this.uploads.delete(key);
      throw new UnsupportedMediaTypeException(\`A photo must be one of: \${PHOTO_TYPES.join(', ')}\`);
    }
    // Stream it from the private disk to the public one
    const photoKey = \`\${randomUUID()}\${EXTENSIONS[type]}\`;
    const { body } = await this.uploads.get(key);
    await this.photos.put(photoKey, body, {
      contentType: type,
      contentLength: file.size,
      cacheControl: PHOTO_CACHE_CONTROL,
    });
    await this.uploads.delete(key);
    return this.replace(productId, photoKey);
  }
}</code></pre>
<p><code>signedUpload()</code>은 URL, 메소드 (<code>PUT</code>)를 반환하며 클라이언트가 전송해야하며 URL이 만료되면 안됩니다. URL은 정확히 선언 된 내용 유형과 크기에 서명됩니다 : 다른 <code>Content-Type</code> 또는 다른 길이의 몸은 저장 (<code>403</code>)에 의해 거부되므로 앱은 2 MB 사진이 발표 된 2 GB 비디오를 보낼 수 없습니다.</p>
<p>선언된 유형은 여전히 클라이언트의 주장입니다. <code>completeUpload()</code> 따라서 위탁되지 않는 한 업로드를 처리:</p>
<ul>
<li><strong>키는이 제품에 대해 덧붙여야 합니다.</strong> 그 체크 없이 클라이언트는 <code>invoices/ord_1000.pdf</code>을 제출하고 공개 사진 디스크에 API 사본 누군가의 청구서를 가지고 있습니다.</li>
<li>크기는 <code>stat()</code>로 다시 체크되어 신체없이 파일 메타 데이터를 반환합니다.</li>
<li>바이트는 범위 <code>get()</code>과 함께 첫 번째 16 만에 읽기하여 확인되며 JPEG, PNG, GIF, WebP, AVIF, HEIC 및 PDF를 인식하는 <code>detectContentType()</code>로 전달합니다.</li>
</ul>
<p>한 디스크에서 다른 디스크로 흘러나간 사진은 다음과 같습니다. <code>get()</code>는 Node 스트림으로 몸을 돌려주고, 이를 받아들일 수 있으므로, 파일이 메모리 전체에 앉지 않습니다. S3에서 다운로드 및 업로드하는 API 인스턴스를 통해 사진에 대한 벌금; 매우 큰 파일에 대해, 당신은 그들이 어디에 있는지 처리 할 것입니다, 예를 들어 작업.</p>
<p>컨트롤러의 두 가지 경로는 요청에 따라 전달합니다.</p>
<pre data-lang='typescript title="products/photos.controller"'><code>// The mobile app asks for an upload URL, sends the photo there, then submits its key
@Post('products/:id/photo/uploads')
createUpload(@Param('id') id: string, @Body() body: { contentType: string; size: number }) {
  return this.photosService.createUpload(id, body.contentType, body.size);
}

@Put('products/:id/photo')
completeUpload(@Param('id') id: string, @Body('key') key: string) {
  return this.photosService.completeUpload(id, key);
}</code></pre>
<p>로컬 디스크로, 앱에서 업로드 URL 포인트가 다시, 그래서 <code>FilesController</code>은 <code>PUT</code>를 너무받습니다. <code>receiveSignedUpload()</code>는 선임 URL을 가진 S3가 무엇을 합니까: 그것은 서명, expiry, 내용 유형 및 길이를 검사하고, 몸에 디스크에 흐릅니다:</p>
<pre data-lang='typescript title="files/files.controller"'><code>import { Controller, Get, Put, Req, Res } from '@nestjs/common';
import { receiveSignedUpload, serveSignedUrl, StorageDisk } from '@nestjs/storage';
import type { Request, Response } from 'express';

/**
 * Serves the private disk's signed URLs when it is a local disk. With S3, the URLs point at
 * the bucket and this route answers 404.
 */
@Controller('files')
export class FilesController {
  constructor(private readonly storageDisk: StorageDisk) {}

  @Get()
  download(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return serveSignedUrl(this.storageDisk, { req, res });
  }

  @Put()
  upload(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return receiveSignedUpload(this.storageDisk, { req, res });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> On Fastify, 업로드의 몸은 핸들러 읽지 않은 상태로 도달해야 합니다. 기본적으로 JSON과 일반 텍스트를 파쇄하고 <code>415</code>과 다른 내용 유형에 대한 답변을 드리므로 혼자서 몸을 남겨주는 catch-all parser를 등록하십시오. <code>app.getHttpAdapter().getInstance().addContentTypeParser('*', (req, payload, done) =&gt; done(null))</code>.</p>
</blockquote>
<p><code>incoming/</code>에 절대 완료되지 않는 업로드. S3에서, 수명주기 규칙은 그날 후 삭제 (생산 검사 목록 참조).</p>
<h2 id="use-s3-or-r2-in-production">S3 또는 R2를 생산하는 데</h2>
<p>프로덕션에서, 디스크 모두 S3 디스크가됩니다. 로컬 디스크는 다음을 제공 할 수 없습니다. 컨테이너의 파일 시스템은 작업이 교체 될 때 (구축, 스케일 인, 실패 노드), 파일이 가져 오기 및 기타 인스턴스는 읽을 수 없습니다. 공장 변경만; 모든 서비스, 관제사 및 서명한 URL은 작동을 지킵니다:</p>
<pre data-lang='typescript title="storage/storage.config"'><code>import { ConfigService } from '@nestjs/config';
import { LocalDisk, S3Disk, type StorageModuleOptions } from '@nestjs/storage';

export function createStorageOptions(config: ConfigService): StorageModuleOptions {
  if (config.get('storage.driver') === 's3') {
    const s3 = {
      endpoint: config.get&lt;string&gt;('storage.s3.endpoint'),
      region: config.getOrThrow&lt;string&gt;('storage.s3.region'),
    };
    return {
      default: 'private',
      disks: {
        photos: new S3Disk({
          ...s3,
          bucket: config.getOrThrow&lt;string&gt;('storage.s3.photosBucket'),
          publicUrl: config.getOrThrow&lt;string&gt;('storage.s3.photosUrl'),
        }),
        private: new S3Disk({
          ...s3,
          bucket: config.getOrThrow&lt;string&gt;('storage.s3.privateBucket'),
        }),
      },
    };
  }

  // ... the local disks from before
}</code></pre>
<p><code>S3Disk</code>는 표준 <code>AWS_ACCESS_KEY_ID</code>, AWS_SECRET_ACCESS _KEY 및 <code>AWS_SESSION_TOKEN</code> 변수에서 자격 증명을 읽습니다. 자격 증명을 통과하지 않는 한, 객체 또는 함수를 반환하는 경우 (모든 요청 전에 호출, 회전 자격 증명을 위해). 자격 증명 없이, 앱이 시작되지 않습니다. 동일한 클래스는 여러 서비스를 포함합니다:</p>
<table>
<thead>
<tr>
<th>서비스 설명.</th>
<th>Settings</th>
</tr>
</thead>
<tbody><tr>
<td>AWS S3</td>
<td><code>eu-central-1</code>와 같은 <code>region</code>을 설명합니다. <code>endpoint</code>이 없습니다.</td>
</tr>
<tr>
<td>Cloudflare R2</td>
<td><code>endpoint: 'https://&lt;account id&gt;.r2.cloudflarestorage.com'</code>, <code>region: 'auto'</code></td>
</tr>
<tr>
<td>MinIO</td>
<td><code>endpoint: 'http://minio:9000'</code>, <code>forcePathStyle: true</code></td>
</tr>
<tr>
<td>Backblaze B2</td>
<td><code>endpoint: 'https://s3.&lt;region&gt;.backblazeb2.com'</code>, <code>region</code></td>
</tr>
<tr>
<td>Google Cloud Storage</td>
<td><code>endpoint: 'https://storage.googleapis.com'</code>, HMAC 키가 자격 증명, <code>batchDelete: false</code>에</td>
</tr>
</tbody></table>
<p>S3, <code>signedUrl()</code> 및 <code>signedUpload()</code> 반환 예시 URL을 사용하여 버킷이 자체를 검증합니다. 앱의 <code>/files</code> 경로가 포함되지 않습니다. <code>url()</code>는 <code>publicUrl</code> 아래 URL을 반환, 일반적으로 CDN 또는 R2의 공공 버킷 도메인 사진 버킷의 앞에.</p>
<p>스트림을 S3로 업로드합니다. 8 MiB까지 파일이 한 번에 올라갑니다. 더 긴 하나 또는 길이가 알려진 스트림은 멀티 파트 업로드로 올라갑니다. 4 8 MiB 부품은 한 번에 실패하면 실패한 업로드가 결코되지 않습니다. 네트워크 오류, 타임 아웃, 스로틀링 (<code>429</code>, <code>SlowDown</code>) 또는 <code>5xx</code>는 모든 시도에 백업으로 재생됩니다. 디스크 당 멀티 파트, 리트리 및 타임 아웃이 조정됩니다. 재리는 하나의 시도에 대한 시도, <code>false</code> 또는 객체 : 시도, 백오프 (<code>delay</code>, Factor, <code>maxDelay</code> 및 <code>jitter</code>, 또는 시도의 기능 및 오류가 다시 시작되는 경우 다시 시도를 다시 시도하고 다시 시도하는 시도를 반환합니다. (<code>retry</code>)는 재리스트를 중단하고 다시 시도하는 것을 중단합니다.</p>
<blockquote>
<p><strong>Hint</strong> 각 S3 요청은 서명 버전 4과 서명되며 <code>node:crypto</code>에서 구현됩니다. AWS Signature Version 4 테스트 스위트와 Amazon S3 API Reference의 예에 대해 확인하므로 AWS SDK가 설치되지 않습니다.</p>
</blockquote>
<h2 id="try-it">그것을 시도한다.</h2>
<p>서명 키로 앱을 시작, <code>kibble.png</code>, <code>scratching-post.jpg</code> 및 <code>notes.txt</code> 디렉터리에서:</p>
<pre data-lang="bash"><code>$ export STORAGE_SIGNING_KEY=$(openssl rand -hex 32)
$ npm run start</code></pre>
<p>사진 업로드. 그런 다음 이미지로 선언 된 텍스트 파일을 시도, 애플리케이션은 저장하지 않고 거부 :</p>
<pre data-lang="bash"><code>$ curl -F photo=@kibble.png localhost:3000/products/salmon-kibble-2kg/photo
{"id":"salmon-kibble-2kg","photoUrl":"http://localhost:3000/photos/b098be38-74b4-427a-8239-0ab3dc3a31d2.png"}

$ curl -F 'photo=@notes.txt;type=image/png' localhost:3000/products/salmon-kibble-2kg/photo
{"message":"File type not allowed. Allowed types: image/jpeg, image/png, image/webp","error":"Unsupported Media Type","statusCode":415}</code></pre>
<p>사진의 헤더를 묶어:</p>
<pre data-lang="bash"><code>$ PHOTO=$(curl -s -F photo=@kibble.png localhost:3000/products/salmon-kibble-2kg/photo | jq -r .photoUrl)
$ curl -sI "$PHOTO" | grep -iE '^(content-|cache-control|x-content)'
X-Content-Type-Options: nosniff
Cache-Control: public, max-age=31536000, immutable
Content-Type: image/png
Content-Disposition: inline; filename="fc54756b-b451-41a8-82c9-2b979f99849a.png"
Content-Length: 70</code></pre>
<p>청구서에 서명한 링크를 가져 와서 다운로드하여 다른 주문에 대한 동일한 링크를 시도하십시오.</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orders/ord_1000/invoice
{"url":"http://localhost:3000/files?key=invoices%2Ford_1000.pdf&amp;expires=1790319338&amp;disposition=attachment%3B+filename%3D%22invoice-ord_1000.pdf%22&amp;signature=w1O_KuRThM1epUeyqpsbXNGfECkQ9605tZzNjVFMsy8"}

$ INVOICE=$(curl -s localhost:3000/orders/ord_1000/invoice | jq -r .url)
$ curl -sOJ "$INVOICE"
$ head -c 8 invoice-ord_1000.pdf
%PDF-1.7

$ curl "\${INVOICE/ord_1000/ord_1001}"
{"message":"Invalid signed URL","error":"Forbidden","statusCode":403}</code></pre>
<p>마지막으로, 사진을 업로드하면 모바일 앱이됩니다. 업로드 URL에 대해 요청하고, 파일을 보내고, 키를 제출하십시오.</p>
<pre data-lang="bash"><code>$ curl -s localhost:3000/products/sisal-scratching-post/photo/uploads --json "{\\"contentType\\":\\"image/jpeg\\",\\"size\\":$(wc -c &lt; scratching-post.jpg)}" | tee upload.json | jq
{
  "key": "incoming/sisal-scratching-post/7fe80da3-4710-4940-a904-4a1756280440",
  "url": "http://localhost:3000/files?key=incoming%2Fsisal-scratching-post%2F7fe80da3-4710-4940-a904-4a1756280440&amp;expires=1790319638&amp;method=PUT&amp;type=image%2Fjpeg&amp;length=2011&amp;signature=vx-LwzqLUUeTQevHKTDjguRTM3c_FWOjCbik1Uo6Ojg",
  "method": "PUT",
  "headers": {
    "content-type": "image/jpeg"
  },
  "expiresAt": "2026-09-25T07:00:38.736Z"
}

$ curl -T scratching-post.jpg -H 'content-type: image/jpeg' "$(jq -r .url upload.json)"
{"key":"incoming/sisal-scratching-post/7fe80da3-4710-4940-a904-4a1756280440","size":2011,"contentType":"image/jpeg","etag":"\\"7db-65c4922577c58\\""}

$ curl -X PUT localhost:3000/products/sisal-scratching-post/photo --json "$(jq -c '{key}' upload.json)"
{"id":"sisal-scratching-post","photoUrl":"http://localhost:3000/photos/5329e44d-7a45-49a5-96eb-6ea0016da7eb.jpg"}</code></pre>
<p>파일은 <code>storage/photos</code> 및 <code>storage/private</code>에 일반 파일로서, <code>storage/private/invoices/ord_1000.pdf</code>는 송장입니다. 각 <code>.nest-storage</code> 폴더는 쓰기 중에 임시 파일이 붙고 파일 이름이 수행 할 수 없다는 메타 데이터가 있습니다.</p>
<h2 id="testing">테스트</h2>
<p><code>InMemoryDisk</code>은 메모리에 파일을 유지하고 다른 디스크와 같은 행동 : 동일한 키 규칙, 범위, 목록, 메타 데이터 및 서명 URL. S3처럼 <code>a</code> 및 <code>a/b</code> 모두 보유 할 수 있습니다. <code>a</code> 로컬 디스크는 <code>StorageKeyConflictError</code>로 거부합니다. 최종 테스트에서, <code>STORAGE_MODULE_OPTIONS</code>를 overriding에 의해 디스크를 대체, 옵션은 공장을 반환해야:</p>
<pre data-lang='typescript title="test/photos.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { InMemoryDisk, STORAGE_MODULE_OPTIONS } from '@nestjs/storage';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex');

describe('Product photos', () =&gt; {
  let app: INestApplication;
  const photos = new InMemoryDisk({ publicUrl: 'https://photos.example.com' });
  const files = new InMemoryDisk({
    signedUrls: { baseUrl: 'https://api.example.com/files', keys: ['test-signing-key-0123456789abcdef'] },
  });

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(STORAGE_MODULE_OPTIONS)
      .useValue({ default: 'private', disks: { photos, private: files } })
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());
  beforeEach(() =&gt; photos.clear());

  it('stores the photo and returns its public URL', async () =&gt; {
    const res = await request(app.getHttpServer())
      .post('/products/salmon-kibble-2kg/photo')
      .attach('photo', PNG, 'photo.png')
      .expect(201);

    const [key] = photos.keys();
    expect(res.body.photoUrl).toBe(\`https://photos.example.com/\${key}\`);
    expect(await photos.getBuffer(key)).toEqual(PNG);
  });

  it('refuses a file that is not an image', async () =&gt; {
    await request(app.getHttpServer())
      .post('/products/salmon-kibble-2kg/photo')
      .attach('photo', Buffer.from('&lt;html&gt;&lt;/html&gt;'), 'photo.png')
      .expect(415);

    expect(photos.keys()).toEqual([]);
  });
});</code></pre>
<p>과다한 선택권은 공장의 결과를 대체합니다, 그래서 시험은 열쇠를 표시하고 파일 시스템을 만지지 않습니다. <code>keys()</code>은 디스크가 붙은 것을 나열하고 <code>clear()</code>는 그것을 empties. 업로드는 multer와 <code>uploadToDisk()</code>를 생산으로 진행합니다. 바이트 토지 만 다릅니다.</p>
<p>실제 파일 시스템에 도달하는 것을 테스트하려면 대신 임시 디렉터리에 <code>LocalDisk</code>을 사용하십시오. S3-specific 행동을 위해 사전 서명된 URL 또는 멀티 파트 업로드와 같은, 로컬로 실행되는 MinIO 또는 다른 S3-compatible 서버에서 <code>S3Disk</code>를 점합니다.</p>
<h2 id="production-checklist">생산 체크리스트</h2>
<ul>
<li><strong>별도의 물통에 있는 공공 및 개인 파일을 지키십시오.</strong> 사진 버킷 공개 읽는 접근을 주거나 CDN 앞의 CDN을 넣고 CDN에 <code>publicUrl</code>을 가리킵니다. 개인 버킷을 완전히 개인 유지: 송장 및 업로드는 서명된 URL을 통해만 도달 할 수 있습니다. 새로운 S3 버킷이 객체 ACLs가 비활성화되어 있기 때문에, 파일이 잘못되기 쉬운 한 파일에 플래그가 없습니다.</li>
<li>Expire는 버려 졌습니다. <code>incoming/</code>의 객체를 하루에 한 번 삭제하는 개인 버킷에 생명주기 규칙을 추가하고 하루 후 aborts 불완전 멀티 태트 업로드 한 것을 하나.</li>
<li><strong>CORS를 사용한 브라우저에서 직접 업로드 가능</strong> 모바일 앱은 필요하지 않지만 <code>PUT</code>를 사전 서명한 URL로 전송하는 웹 페이지는 콘텐츠 유형 헤더와 함께 사이트의 원산지에서 <code>PUT</code>를 허용한다.</li>
<li><strong>앱을 사용하시는 분만 부여합니다.</strong> <code>s3:GetObject</code>, <code>s3:PutObject</code>, <code>s3:DeleteObject</code> 및 <code>s3:ListBucket</code>를 가진 IAM 정책은 두 개의 물통에 충분합니다. <code>s3:ListBucket</code>를 유지하십시오: 그것 없이, S3는 <code>404</code> 대신 <code>403</code>를 가진 누락된 파일을 위한 요구를 대답하고, <code>exists()</code>는 <code>false</code>를 돌려보내는 대신 실패합니다. 짧은 라이브 <code>credentials</code>의 경우 <code>credentials</code> 함수를 전달합니다.</li>
<li>나머지에서 암호화. S3는 기본적으로 새로운 객체를 암호화; 자신의 KMS 키에 대한, 디스크에 <code>serverSideEncryption: 'aws:kms'</code> 및 <code>kmsKeyId</code> 설정. R2 항상 암호화.</li>
<li><strong>링크를 계속 .</strong> 5분은 사용자의 클릭을 바로 연결하기에 충분합니다. 서명된 URL은 개정할 수 없습니다: 그것은 만료될 때까지 유효하게 체재합니다 (또는, S3에, 그것을 만료되거나 접근을 잃는 자격) 서명될 때까지, 그래서 그 때까지 그것을 사용할 수 있는 누출.</li>
<li>로컬 디스크(개발 및 CI)의 환경당 서명 키를 설정하고, 최소 32자 이상, <code>keys</code>에서 새로운 키를 먼저 입력하여 회전합니다.</li>
<li><strong>생산에 로컬 디스크를 사용하지 마십시오.</strong> 작업이 교체될 때 컨테이너의 디스크 밴시로 작성된 파일과 다른 인스턴스는 읽을 수 없습니다. S3, R2 또는 다른 객체 저장소를 사용 (제작에서 S3 또는 R2 사용); 로컬 디스크는 개발 및 테스트, 모듈은 <code>NODE_ENV=production</code>과 함께 찾을 때 시작시 경고를 기록합니다. <a href="#/application/file-storage#use-s3-or-r2-in-production">↗ Use S3 or R2 in production</a></li>
<li><strong>사용자 입력에서 관리되는 모든 키들을 치료합니다.</strong> 키는 모든 디스크에 유효 (<code>..</code>, 절대 경로 없음, 제어 문자 없음), 그래서 사용자 입력 디스크를 탈출 할 수 없습니다, 하지만 그것은 여전히 그것에 어떤 파일 이름을 지정할 수 있습니다. 위에 업로드 엔드포인트로 제어하는 ids에서 키를 만듭니다.</li>
</ul>
<h2 id="reference">이름 *</h2>
<h3 id="module-options">모듈 옵션 설명.</h3>
<p><code>StorageModule.forRoot()</code>은 이러한 옵션을 가지고 <code>forRootAsync()</code> 공장 <code>default</code> 및 디스크 인스턴스를 반환합니다. 디스크 클래스, <code>imports</code> 및 <code>isGlobal</code>는 <code>useFactory</code>, <code>useClass</code> 또는 <code>useExisting</code> 옆에 앉아 있습니다. 옵션은 <code>STORAGE_MODULE_OPTIONS</code>로 제공됩니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>disks</code></td>
<td>none (필수)</td>
<td>이름의 디스크: 인스턴스, 또는 <code>StorageDisk</code> 클래스는 즉시, 주입 할 수 있습니다. 디스크 구성을 참조하십시오. <a href="#/application/file-storage#configure-the-disks">↗ Configure the disks</a></td>
</tr>
<tr>
<td><code>default</code></td>
<td>유일한 디스크</td>
<td><code>StorageDisk</code> 및 <code>storage.disk()</code>가 해결되는 디스크. 1개 이상의 디스크에 필요한 디스크.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>아무도</td>
<td>디스크 클래스를 내보내는 모듈.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td><code>Storage</code>, <code>StorageDisk</code> 및 글로벌 디스크를 등록합니다.</td>
</tr>
</tbody></table>
<h3 id="disk-methods">Disk 메소드</h3>
<p>모든 디스크는 동일한 방법, 키 규칙 및 오류가 있습니다<code>.</code> I<code>/</code>O는 선택 <code>signal</code>, <code>AbortSignal</code>를 가지고 있는 모든 방법: 통화는 그 이유와 거절하고 <code>S3Disk</code>는 재시동을 멈추습니다<code>.</code> <code>get()</code> 이후 낙태는 <code>body</code> 스트림을 해결했습니다<code>.</code> 키는 비어 있는, <code>.</code> 또는 <code>..</code> 세그먼트, backslashes 또는 통제 문자 없이 대부분의 1024 UTF-8 바이트에 관계되는, <code>/</code> 격리된 경로입니다<code>.</code></p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>put(key, body, options)</code></td>
<td>파일이 원자로로로 작성합니다. 옵션: <code>contentType</code> (기본값으로 확장에서), <code>cacheControl</code>, <code>contentDisposition</code>, <code>metadata</code> (문자 값, 합계 2 KB), <code>contentLength</code>, <code>signal</code>. <code>key</code>, <code>size</code>, <code>contentType</code> 및 <code>etag</code>에 용해합니다.</td>
</tr>
<tr>
<td><code>get(key, options)</code></td>
<td>파일 메타데이터와 <code>body</code> 노드 스트림으로 <code>range</code>가 <code>start</code>와 <code>end</code>, <code>suffix</code>를 포함합니다. 또한 <code>signal</code>도 있습니다.</td>
</tr>
<tr>
<td><code>getBuffer(key, options)</code>, <code>getText(key, options)</code></td>
<td>전체 파일. 옵션: <code>signal</code>.</td>
</tr>
<tr>
<td><code>stat(key, options)</code>, <code>exists(key, options)</code></td>
<td>몸 없이 메타데이터, 또는 파일이 존재 여부. 옵션: <code>signal</code>.</td>
</tr>
<tr>
<td><code>delete(keys, options)</code></td>
<td>한 키 또는 배열. 키를 누른 것은 무시됩니다. 옵션 : <code>signal</code>; 키 사이의 abort 중지는 이미 삭제 된 것을 유지.</td>
</tr>
<tr>
<td><code>list(options)</code>, <code>listAll(options)</code></td>
<td><code>key</code>, <code>size</code>, <code>lastModified</code> 및 <code>etag</code>의 페이지는 <code>cursor</code>로 UTF-8 바이트 주문에서. 옵션 : <code>prefix</code>, <code>cursor</code>, <code>limit</code> (최대 1000, 기본), <code>signal</code>. <code>listAll()</code>는 모든 페이지를 이베이합니다.</td>
</tr>
<tr>
<td><code>copy(from, to, options)</code>, <code>move(from, to, options)</code></td>
<td>디스크 내에서, 메타데이터 포함. 옵션: <code>signal</code>; 모든 변경 전에 abort 중지.</td>
</tr>
<tr>
<td><code>url(key)</code></td>
<td><code>publicUrl</code>의 공개 URL. 하나가 없는 던지기.</td>
</tr>
<tr>
<td><code>signedUrl(key, options)</code></td>
<td>다운로드 링크. 옵션 : <code>expiresIn</code> (기본 15 분, 대부분의 7 일), <code>filename</code>, <code>disposition</code>. 개인 청구서를 유지하십시오. <a href="#/application/file-storage#keep-invoices-private">↗ Keep invoices private</a></td>
</tr>
<tr>
<td><code>signedUpload(key, options)</code></td>
<td><code>url</code>, <code>method</code> (<code>PUT</code>), <code>headers</code> 및 <code>expiresAt</code> 직접 업로드. 옵션: <code>contentType</code> (필수), <code>contentLength</code>, <code>expiresIn</code>. 모바일 앱에서 저장하기 위해 바로 업로드. <a href="#/application/file-storage#upload-straight-to-storage-from-the-mobile-app">↗ Upload straight to storage from the mobile app</a></td>
</tr>
</tbody></table>
<h3 id="disks">Disks</h3>
<table>
<thead>
<tr>
<th>Disk</th>
<th>옵션</th>
</tr>
</thead>
<tbody><tr>
<td><code>LocalDisk</code></td>
<td><code>root</code> (시작시 생성됨), <code>publicUrl</code>, <code>signedUrls</code>. 개발 및 테스트를 위해. <code>path(key)</code>는 파일의 절대 경로가 반환됩니다.</td>
</tr>
<tr>
<td><code>S3Disk</code></td>
<td><code>bucket</code> (필수), <code>region</code>, <code>endpoint</code>, <code>forcePathStyle</code>, <code>credentials</code>, <code>prefix</code>, <code>serverSideEncryption</code>, <code>kmsKeyId</code>, <code>multipart</code>, <code>retry</code>, <code>timeout</code>, <code>batchDelete</code>, <code>fetch</code>, <code>publicUrl</code>. 생산에 S3 또는 R2를 사용해보십시오. <a href="#/application/file-storage#use-s3-or-r2-in-production">↗ Use S3 or R2 in production</a></td>
</tr>
<tr>
<td><code>InMemoryDisk</code></td>
<td><code>publicUrl</code>, <code>signedUrls</code>. <a href="#/application/file-storage#testing">테스트</a>, <code>keys()</code> 및 <code>clear()</code>. 테스트 참조.</td>
</tr>
</tbody></table>
<p><code>signedUrls</code>은 <code>baseUrl</code>, URL, <code>keys</code>를 제공하는 경로, 최소 32자 <code>keys</code>를 서명합니다. 첫 번째 키 표지판과 모두 확인합니다. <code>S3Disk</code> 기본: <code>AWS_REGION</code>에서 <code>region</code>, 다음 <code>AWS_DEFAULT_REGION</code>, 다음 <code>us-east-1</code>; <code>AWS_ACCESS_KEY_ID</code>, <code>AWS_SECRET_ACCESS_KEY</code> 및 <code>AWS_SESSION_TOKEN</code>에서 압흔; <code>multipart</code> 8 MiB의 <code>partSize</code> 및 4의 <code>concurrency</code>; <code>retry: 3</code>, 전체 지터와 함께 20 초에 백 오프, <code>timeout</code>; <code>batchDelete: true</code>.</p>
<h3 id="http-helpers">HTTP 돕기</h3>
<table>
<thead>
<tr>
<th>Helper</th>
<th>옵션</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>uploadToDisk(options)</code></td>
<td><code>disk</code> (이름 또는 인스턴스, 기본 <code>disk</code>), <code>contentTypes</code>, <code>detectContentType</code>, <code>contentTypeSampleBytes</code> (기본 4 KiB, 1 바이트에서 64 KiB, <code>detectContentType</code>), <code>cacheControl</code>, <code>key</code>, <code>metadata</code>을 요구합니다</td>
<td><code>FileInterceptor()</code>의 저장 엔진. <code>key</code> 및 <code>metadata</code>는 파일과 요청의 기능입니다. <code>detectContentType(bytes, file)</code>는 파일의 유형을 반환합니다 내장 감지가 인식되지 않습니다, 또는 <code>undefined</code>, 약속을 반환 할 수 있습니다. 제품 사진을 업로드하고 CSV 및 기타 텍스트 형식을 수락하십시오. <a href="#/application/file-storage#upload-product-photos">↗ Upload product photos</a> <a href="#/application/file-storage#accept-csv-and-other-text-formats">↗ Accept CSV and other text formats</a></td>
</tr>
<tr>
<td><code>serveFile(disk, key, options)</code></td>
<td><code>res</code> (필수), <code>req</code>, <code>disposition</code> (기본 <code>attachment</code>), <code>filename</code>, <code>cacheControl</code></td>
<td><code>req</code>를 부여할 때 <code>Range</code>와 <code>If-None-Match</code> 지원과 함께 응답으로 파일을 스트리밍합니다.</td>
</tr>
<tr>
<td><code>serveSignedUrl(disk, options)</code></td>
<td><code>req</code>, <code>res</code>, <code>cacheControl</code></td>
<td>앱 예약 서명 다운로드 URL을 검증하고 제공합니다. Serve가 개발 URL을 서명했습니다. <a href="#/application/file-storage#serve-signed-urls-in-development">↗ Serve signed URLs in development</a></td>
</tr>
<tr>
<td><code>receiveSignedUpload(disk, options)</code></td>
<td><code>req</code>, <code>res</code>, <code>maxSize</code></td>
<td>앱 보존 서명된 업로드 URL을 검증하고 <code>PUT</code> 바디를 디스크에 스트림합니다. <code>maxSize</code> 제한은 <code>contentLength</code>없이 서명되었습니다.</td>
</tr>
<tr>
<td><code>detectContentType(bytes)</code></td>
<td>아무도</td>
<td>첫 번째 16 바이트에서 파일의 유형 : JPEG, PNG, GIF, WebP, AVIF, HEIC 또는 PDF, 다른 <code>undefined</code>. 그것은 내장 검출 <code>uploadToDisk()</code> 실행이며 <code>detectContentType</code> 옵션의 아무것도 알 수 있습니다.</td>
</tr>
</tbody></table>
<h3 id="errors">오류</h3>
<p>모든 오류가 <code>StorageError</code>을 확장합니다. HTTP 헬퍼 밖에서 <code>HttpException</code>s가 아니라 API에 뭔가를 의미하는 자체 코드를 붙여 넣기 때문입니다.</p>
<table>
<thead>
<tr>
<th>오류</th>
<th><code>status</code></th>
<th>언제</th>
</tr>
</thead>
<tbody><tr>
<td><code>StorageFileNotFoundError</code></td>
<td>404</td>
<td><code>get()</code>, <code>stat()</code>, <code>copy()</code> 또는 <code>move()</code> 누락 <code>key</code>. <code>key</code>가 있습니다.</td>
</tr>
<tr>
<td><code>StorageInvalidKeyError</code></td>
<td>400</td>
<td>키 규칙을 깨는 열쇠. <code>reason</code>이 있습니다.</td>
</tr>
<tr>
<td><code>StorageBodyLengthError</code></td>
<td>400</td>
<td>몸은 <code>contentLength</code>과 일치하지 않았습니다. <code>expected</code>와 <code>received</code>가 있습니다.</td>
</tr>
<tr>
<td><code>StorageRangeNotSatisfiableError</code></td>
<td>416</td>
<td>파일의 끝을 과거 시작 하는 범위. <code>size</code>.</td>
</tr>
<tr>
<td><code>StorageKeyConflictError</code></td>
<td>409</td>
<td>로컬 디스크는 <code>a</code>과 <code>a/b</code> 모두 보유 할 수 없습니다.</td>
</tr>
<tr>
<td><code>StorageSignedUrlError</code></td>
<td>403</td>
<td>서명된 URL은 검증을 실패했습니다. <code>reason</code>는 <code>missing</code>, <code>invalid</code>, <code>expired</code> 또는 <code>method</code>입니다.</td>
</tr>
<tr>
<td><code>StorageServiceError</code></td>
<td>아무도</td>
<td>객체 저장소가 거부되거나 실패했습니다. 코드가 있습니다 (accessDenied 또는 <code>SlowDown</code>과 같은), <code>upstreamStatus</code>, <code>requestId</code> 및 작동.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>@nestjs/storage</code> keeps files on named disks (a local folder, S3 or an S3-compatible store such as R2) behind one API, with public and signed URLs.</p>
<blockquote>
<p><strong>Hint</strong> For a complete upload service built on this package, follow <a href="#/tutorials/file-uploads">Build a file upload service in Node.js</a>.</p>
</blockquote>
<p>An online store for cat food and supplies keeps three kinds of files. Product photos are uploaded by staff and shown to everyone. Invoices are PDF files that only the customer who paid should be able to download. And the warehouse team photographs products with the store's mobile app, which uploads large photos that shouldn't have to pass through the order API.</p>
<p>In development, all of this should work from a folder on the laptop. In production, the files go to S3 or Cloudflare R2, because the API runs on several instances and none of them has a disk that lasts. The code that stores and serves files should be the same in both.</p>
<p><code>@nestjs/storage</code> gives each place files live a name, a <strong>disk</strong>, and one API for all of them: <code>put()</code>, <code>get()</code>, <code>list()</code>, <code>delete()</code>, public URLs and signed URLs. It ships a local disk, an S3 disk that works with AWS S3 and S3-compatible stores (Cloudflare R2, MinIO, Backblaze B2), and an in-memory disk for tests. It talks to S3 over <code>fetch</code>, with no AWS SDK, and depends only on <code>@nestjs/common</code> and <code>@nestjs/core</code>.</p>
<p>It doesn't parse uploads. multer on Express and <code>@nestjs/platform-fastify/multipart</code> on Fastify keep doing that, with <code>FileInterceptor()</code> as usual. This package is where the files end up: it provides a storage engine that streams each upload straight onto a disk.</p>
<p>In this tutorial, you'll:</p>
<ul>
<li>configure a public disk for photos and a private disk for everything else,</li>
<li>stream photo uploads onto the photos disk, with the type and size checked before anything is written,</li>
<li>store invoices privately and hand out download links that expire after five minutes,</li>
<li>let the mobile app upload photos directly to storage, with a signed upload URL,</li>
<li>switch from local disks to S3 or R2 with configuration alone,</li>
<li>test all of it against in-memory disks.</li>
</ul>
<h2 id="installation">Installation</h2>
<p>To get started, install the required dependencies:</p>
<pre data-lang="bash"><code>$ npm i --save @nestjs/storage @nestjs/config</code></pre>
<h2 id="configure-the-disks">Configure the disks</h2>
<p>The app needs two disks. <code>photos</code> holds product photos, which anyone may see, so it has a public URL. <code>private</code> holds invoices and uploads that haven't been checked yet, and is only reachable through signed URLs. Keeping public and private files on separate disks (separate buckets, in production) means a file never becomes public by accident.</p>
<p>Start with the configuration, a <a href="#/application/configuration#custom-configuration-files">custom configuration file</a> for <code>@nestjs/config</code>. <code>STORAGE_DRIVER</code> will pick local disks or S3 <a href="#/application/file-storage#use-s3-or-r2-in-production">in production</a>; until then, everything is local:</p>
<pre data-lang='typescript title="config/configuration.ts"'><code>export default () =&gt; ({
  appUrl: process.env.APP_URL ?? 'http://localhost:3000',
  storage: {
    // 'local' in development, 's3' in production (AWS S3, Cloudflare R2, MinIO...)
    driver: process.env.STORAGE_DRIVER ?? 'local',
    root: process.env.STORAGE_ROOT ?? 'storage',
    signingKey: process.env.STORAGE_SIGNING_KEY,
    s3: {
      endpoint: process.env.S3_ENDPOINT,
      region: process.env.S3_REGION ?? 'auto',
      photosBucket: process.env.S3_PHOTOS_BUCKET ?? 'store-photos',
      privateBucket: process.env.S3_PRIVATE_BUCKET ?? 'store-private',
      photosUrl: process.env.PHOTOS_CDN_URL,
    },
  },
});</code></pre>
<p>The disks are built from that configuration by a factory function:</p>
<pre data-lang='typescript title="storage/storage.config"'><code>import { ConfigService } from '@nestjs/config';
import { LocalDisk, type StorageModuleOptions } from '@nestjs/storage';

export function createStorageOptions(config: ConfigService): StorageModuleOptions {
  const appUrl = config.getOrThrow&lt;string&gt;('appUrl');
  const root = config.getOrThrow&lt;string&gt;('storage.root');
  return {
    default: 'private',
    disks: {
      // Product photos: public, served by the app in development
      photos: new LocalDisk({ root: \`\${root}/photos\`, publicUrl: \`\${appUrl}/photos\` }),
      // Invoices and uploads in progress: only reachable through signed URLs
      private: new LocalDisk({
        root: \`\${root}/private\`,
        signedUrls: {
          baseUrl: \`\${appUrl}/files\`,
          keys: [config.getOrThrow&lt;string&gt;('storage.signingKey')],
        },
      }),
    },
  };
}</code></pre>
<p>A <code>LocalDisk</code> keeps files in a directory, which it creates at startup. <code>publicUrl</code> is where the files can be fetched publicly: the photos disk's <code>url(key)</code> returns URLs under it. In development, the app itself will serve that path (see <a href="#/application/file-storage#upload-product-photos">Upload product photos</a>); in production, a CDN will.</p>
<p>A local directory can't produce signed URLs the way S3 does, so the private disk signs its own: with <code>signedUrls</code>, its <code>signedUrl()</code> returns URLs under <code>baseUrl</code>, signed with HMAC-SHA256, which the app verifies and serves (see <a href="#/application/file-storage#serve-signed-urls-in-development">Serve signed URLs in development</a>). <code>keys</code> takes one or more keys. The first signs, and all of them verify, so you can rotate a key by putting the new one first and removing the old one once the links it signed have expired. A key must have at least 32 characters.</p>
<p>Register the module with <code>forRootAsync()</code>, so the factory can read <code>ConfigService</code>:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { StorageModule } from '@nestjs/storage';
import configuration from './config/configuration.js';
import { createStorageOptions } from './storage/storage.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    StorageModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createStorageOptions,
    }),
  ],
})
export class AppModule {}</code></pre>
<p><code>StorageModule</code> is global. Services inject a disk in one of three ways:</p>
<table>
<thead>
<tr>
<th>Injection</th>
<th>Gives you</th>
</tr>
</thead>
<tbody><tr>
<td><code>private readonly files: StorageDisk</code></td>
<td>The default disk, here <code>private</code></td>
</tr>
<tr>
<td><code>@InjectDisk('photos') private readonly photos: StorageDisk</code></td>
<td>The disk called <code>photos</code></td>
</tr>
<tr>
<td><code>private readonly storage: Storage</code></td>
<td>Every disk: <code>storage.disk('photos')</code>, for code that picks a disk at runtime</td>
</tr>
</tbody></table>
<p>Configuration mistakes stop the application at startup. Without <code>STORAGE_SIGNING_KEY</code>, <code>getOrThrow()</code> reports the missing key; with a short one, the error says the signing key must have at least 32 characters. The same goes for a <code>default</code> that names no disk, and for a class that injects a disk name no configuration provides:</p>
<pre data-lang="text"><code>PhotosService injects the disk "photos" (@InjectDisk('photos')), but StorageModule has no disk by that name. Configured disks: private.</code></pre>
<h2 id="upload-product-photos">Upload product photos</h2>
<p>Photos may be JPEG, PNG or WebP images of up to 5 MiB. The rules are shared by the upload endpoint below and the <a href="#/application/file-storage#upload-straight-to-storage-from-the-mobile-app">mobile uploads</a> further down:</p>
<pre data-lang='typescript title="products/photo-rules.ts"'><code>/** What a product photo may be, wherever it is uploaded from. */
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5 MiB
/** Every photo gets a new key, so browsers and the CDN may cache it forever. */
export const PHOTO_CACHE_CONTROL = 'public, max-age=31536000, immutable';</code></pre>
<p>The upload endpoint uses <code>FileInterceptor()</code> from <code>@nestjs/platform-express</code>, as any upload does. The difference is the <code>storage</code> option: <code>uploadToDisk()</code> is a multer storage engine that streams the file onto a disk instead of into memory or a temp folder:</p>
<pre data-lang='typescript title="products/photos.controller"'><code>import { BadRequestException, Controller, Get, Param, Post, Req, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { InjectDisk, serveFile, StorageDisk, uploadToDisk, type StoredUpload } from '@nestjs/storage';
import type { Request, Response } from 'express';
import { MAX_PHOTO_SIZE, PHOTO_CACHE_CONTROL, PHOTO_TYPES } from './photo-rules.js';
import { PhotosService } from './photos.service.js';

@Controller()
export class PhotosController {
  constructor(
    private readonly photosService: PhotosService,
    @InjectDisk('photos') private readonly photos: StorageDisk,
  ) {}

  @Post('products/:id/photo')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: uploadToDisk({ disk: 'photos', contentTypes: PHOTO_TYPES, cacheControl: PHOTO_CACHE_CONTROL }),
      limits: { fileSize: MAX_PHOTO_SIZE, files: 1 },
    }),
  )
  upload(@Param('id') id: string, @UploadedFile() file: StoredUpload | undefined) {
    if (!file) {
      throw new BadRequestException('Attach the image as the "photo" field');
    }
    return this.photosService.replace(id, file.key);
  }

  // Development only: in production a CDN serves the photos bucket at \`publicUrl\`
  @Get('photos/:file')
  serve(@Param('file') file: string, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return serveFile(this.photos, file, { req, res, disposition: 'inline' });
  }
}</code></pre>
<p>By the time the handler runs, the photo is stored. <code>uploadToDisk()</code> has done three things on the way:</p>
<ul>
<li><strong>It checked what the file is, not what the client says it is.</strong> A browser sends the type it guesses from the file name, and a script can send anything, so a file declared <code>image/png</code> may well be an HTML page or an SVG with a script in it. The engine reads the first bytes of the stream, detects the type from their signature (JPEG, PNG, GIF, WebP, AVIF, HEIC and PDF are built in; <a href="#/application/file-storage#accept-csv-and-other-text-formats">other formats</a> take a detector of your own), and refuses anything not in <code>contentTypes</code> with a <code>415</code> before a byte is written. The stored content type is the detected one, never the client's.</li>
<li><strong>It enforced the size limit without leaving a partial file.</strong> multer stops reading at <code>limits.fileSize</code>. The engine then refuses to commit what it received: the request fails with <code>413 File too large</code>, nothing is stored, and no file is replaced.</li>
<li><strong>It picked the key.</strong> By default, a random UUID and the extension of the detected type, such as <code>2f1c0d6e-….png</code>. Unique keys matter: an upload never overwrites another, and a cached photo never goes stale.</li>
</ul>
<p><code>@UploadedFile()</code> returns a <code>StoredUpload</code>: multer's usual fields (<code>fieldname</code>, <code>originalname</code>, <code>mimetype</code>, <code>size</code>) plus <code>key</code>, <code>disk</code>, <code>contentType</code> and <code>etag</code>. <code>mimetype</code> is still the client's claim; use <code>contentType</code>.</p>
<blockquote>
<p><strong>Hint</strong> <code>ParseFilePipe</code> and its validators run after the interceptor, when a streamed file is already stored, and <code>FileTypeValidator</code> needs the file in memory to check its bytes. With <code>uploadToDisk()</code>, check type and size in the engine, as above. On Fastify, import <code>FileInterceptor</code> from <code>@nestjs/platform-fastify/multipart</code> and register <code>@fastify/multipart</code>; <code>uploadToDisk()</code> works the same with both.</p>
</blockquote>
<p>Products have this shape, and the application's <code>ProductsService</code> has <code>findOne(id)</code>, which throws <code>NotFoundException</code> for an unknown id, and <code>setPhoto(id, key)</code>:</p>
<pre data-lang='typescript title="products/product.ts"'><code>export interface Product {
  id: string;
  name: string;
  /** Price in cents */
  price: number;
  /** Where the photo lives on the \`photos\` disk */
  photoKey?: string;
}</code></pre>
<p>The service records the new photo, and deletes the previous one:</p>
<pre data-lang='typescript title="products/photos.service"'><code>import { Injectable } from '@nestjs/common';
import { InjectDisk, StorageDisk } from '@nestjs/storage';
import { ProductsService } from './products.service.js';

@Injectable()
export class PhotosService {
  constructor(
    private readonly productsService: ProductsService,
    @InjectDisk('photos') private readonly photos: StorageDisk,
  ) {}

  async replace(productId: string, key: string): Promise&lt;{ id: string; photoUrl: string }&gt; {
    let previous: string | undefined;
    try {
      previous = this.productsService.findOne(productId).photoKey;
      this.productsService.setPhoto(productId, key);
    } catch (error) {
      // The upload is already stored: don't leave it behind for a product that doesn't exist
      await this.photos.delete(key);
      throw error;
    }
    if (previous) {
      await this.photos.delete(previous);
    }
    return { id: productId, photoUrl: this.photos.url(key) };
  }
}</code></pre>
<p>The interceptor runs before the handler, so the file is stored even when the product turns out not to exist. The service deletes it in that case, which keeps a mistyped id from leaving orphans behind. <code>url(key)</code> builds the public URL from the disk's <code>publicUrl</code>.</p>
<p>The <code>GET photos/:file</code> route serves photos in development. <code>serveFile()</code> streams a file from a disk as the response, with <code>Content-Type</code>, <code>Content-Length</code>, <code>ETag</code>, <code>Last-Modified</code>, the <code>Cache-Control</code> stored with the file (<code>private</code> when none is, so a shared cache never keeps a file that may be one user's), and <code>X-Content-Type-Options: nosniff</code>, so the browser never second-guesses the type. <code>disposition: 'inline'</code> lets the browser show the image; for types that could run script in your origin, such as HTML or SVG, <code>serveFile()</code> sends <code>Content-Disposition: attachment</code> regardless. It answers <code>Range</code> requests with <code>206</code>, <code>If-None-Match</code> with <code>304</code>, and a missing file with <code>404</code>.</p>
<p>Register the feature module, and import <code>ProductsModule</code> in <code>AppModule</code>:</p>
<pre data-lang='typescript title="products/products.module"'><code>import { Module } from '@nestjs/common';
import { PhotosController } from './photos.controller.js';
import { PhotosService } from './photos.service.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [PhotosController],
  providers: [ProductsService, PhotosService],
})
export class ProductsModule {}</code></pre>
<h3 id="accept-csv-and-other-text-formats">Accept CSV and other text formats</h3>
<p>Built-in detection recognizes formats by the fixed bytes they start with. A CSV file has no such signature, so <code>contentTypes: ['text/csv']</code> on its own refuses every CSV with a <code>415</code>. For a format like that, pass <code>detectContentType</code>: a function that receives the start of the file and returns its type, or <code>undefined</code> when it doesn't recognize it.</p>
<p>Staff update prices by uploading a spreadsheet export. The app recognizes one by its header row:</p>
<pre data-lang='typescript title="products/price-list.ts"'><code>/** The header row of a price list exported from the spreadsheet */
const PRICE_LIST_HEADER = 'sku,price';

/** Recognizes a price list by its first line. It doesn't check the rows. */
export function detectPriceList(bytes: Buffer): string | undefined {
  // Spreadsheet apps often start a UTF-8 export with a byte order mark: TextDecoder drops it
  const text = new TextDecoder().decode(bytes);
  const header = text.split(/\\r?\\n/, 1)[0];
  return header === PRICE_LIST_HEADER ? 'text/csv; charset=utf-8' : undefined;
}</code></pre>
<p>The upload endpoint allows <code>text/csv</code> and passes the function to <code>uploadToDisk()</code>. Price lists go to the private disk, because nobody has checked their rows yet:</p>
<pre data-lang='typescript title="products/price-lists.controller"'><code>@Post('products/price-lists')
@UseInterceptors(
  FileInterceptor('prices', {
    storage: uploadToDisk({
      disk: 'private',
      key: (file) =&gt; \`price-lists/\${randomUUID()}\${file.extension}\`,
      contentTypes: ['text/csv'],
      detectContentType: detectPriceList,
    }),
    limits: { fileSize: 1024 * 1024, files: 1 },
  }),
)
importPrices(@UploadedFile() file: StoredUpload | undefined) {
  if (!file) {
    throw new BadRequestException('Attach the price list as the "prices" field');
  }
  return this.priceListsService.import(file.key);
}</code></pre>
<ul>
<li><strong>Built-in detection comes first.</strong> The function only runs when the file isn't one of the built-in formats. A PNG renamed to <code>prices.csv</code> is still detected as a PNG, and refused. Passing the exported <code>detectContentType()</code> helper as the option does nothing, because that's the check that already ran.</li>
<li><strong>It sees the start of the file.</strong> <code>bytes</code> holds the first 4 KiB, or the whole file when it's smaller. To change that, set <code>contentTypeSampleBytes</code> to a whole number from 1 byte to 64 KiB (it requires <code>detectContentType</code>). The second argument has <code>originalname</code> and <code>mimetype</code>, but they're the client's claims, so decide from the bytes.</li>
<li><strong>What it returns is checked against <code>contentTypes</code>.</strong> Types are compared without their parameters: <code>text/csv</code> in the list allows <code>text/csv; charset=utf-8</code>. When the function returns <code>undefined</code>, or a type that isn't in the list, the upload is refused with a <code>415</code> before a byte is written. Without <code>contentTypes</code>, any returned type is accepted, and an unrecognized file is stored as <code>application/octet-stream</code>.</li>
<li><strong>The returned type is the one the file is stored and served with.</strong> Include the charset for text formats. It also sets the extension: <code>file.extension</code> is <code>.csv</code> in <code>key()</code> above, and the default key ends with it too.</li>
<li><strong>It may be async.</strong> The engine waits for the promise while it holds the request, so it must settle quickly. Return <code>undefined</code> for a file you don't recognize rather than throwing: an error fails the upload as it would anywhere else in the request, so anything but an <code>HttpException</code> becomes a <code>500</code> instead of a <code>415</code>. So does returning anything but a string or <code>undefined</code>.</li>
</ul>
<blockquote>
<p><strong>Warning</strong> The function classifies the start of the file. It doesn't validate the file: a price list with the right header can hold anything after it. <code>PriceListsService.import()</code> must read the whole file, check every row, and delete <code>file.key</code> when it rejects the list, as with any check that runs after the interceptor.</p>
</blockquote>
<h2 id="keep-invoices-private">Keep invoices private</h2>
<p>An invoice is generated the first time a customer asks for it and stored on the private disk. A real app renders the PDF with a library or a rendering service; this stand-in is enough to follow the flow:</p>
<pre data-lang='typescript title="invoices/render-invoice.ts"'><code>import type { Order } from '../orders/order.interface.js';

const usd = (cents: number) =&gt; (cents / 100).toFixed(2);

/** A stand-in for a real PDF renderer (pdfkit, a headless browser, a rendering service). */
export function renderInvoice(order: Order): Buffer {
  const lines = order.items.map((item) =&gt; \`% \${item.quantity} x \${item.name}  \${usd(item.price)}\`);
  return Buffer.from(
    ['%PDF-1.7', \`% Invoice for \${order.id}\`, ...lines, \`% Total \${usd(order.total)} USD\`, '%%EOF', ''].join('\\n'),
  );
}</code></pre>
<p>The service reads the order with the application's <code>OrdersService</code>, in which order <code>ord_1000</code> has been paid and <code>ord_1001</code> hasn't, stores the invoice once, and returns a signed link to it:</p>
<pre data-lang='typescript title="invoices/invoices.service"'><code>import { ConflictException, Injectable } from '@nestjs/common';
import { StorageDisk } from '@nestjs/storage';
import { OrdersService } from '../orders/orders.service.js';
import { renderInvoice } from './render-invoice.js';

@Injectable()
export class InvoicesService {
  constructor(
    private readonly ordersService: OrdersService,
    // No name: the default disk, \`private\`
    private readonly storageDisk: StorageDisk,
  ) {}

  async downloadUrl(orderId: string) {
    const order = this.ordersService.findOne(orderId);
    if (order.status === 'pending') {
      throw new ConflictException(\`Order \${orderId} has not been paid yet\`);
    }
    const key = \`invoices/\${order.id}.pdf\`;
    if (!(await this.storageDisk.exists(key))) {
      await this.storageDisk.put(key, renderInvoice(order), {
        contentType: 'application/pdf',
        metadata: { orderId: order.id },
      });
    }
    const url = await this.storageDisk.signedUrl(key, {
      expiresIn: '5m',
      filename: \`invoice-\${order.id}.pdf\`,
    });
    return { url };
  }
}</code></pre>
<p><code>put()</code> takes a <code>Buffer</code>, a string, a <code>Uint8Array</code>, a Node stream, a web <code>ReadableStream</code>, or any async iterable of bytes. On every disk, a write is atomic: a reader sees the old file or the new one, never half of one, and a write that fails leaves nothing behind. <code>metadata</code> stores your own string values with the file; <code>stat()</code> and <code>get()</code> return them.</p>
<p>For <code>LocalDisk</code>, a failed filesystem write removes the temporary file and preserves any existing file. If writing makes no progress, or the persisted size differs from the bytes written, <code>put()</code> rejects with <code>StorageError</code>.</p>
<p><code>signedUrl()</code> returns a link that works without any other credentials until it expires. <code>expiresIn</code> is a duration: <code>'5m'</code>, <code>'1h'</code>, or milliseconds, 15 minutes by default and at most 7 days, S3's limit. <code>filename</code> sets the name the browser saves the file under.</p>
<p>The endpoint returns the link rather than the file, which lets a web page or the mobile app open it directly:</p>
<pre data-lang='typescript title="orders/orders.controller"'><code>import { Controller, Get, Param } from '@nestjs/common';
import { InvoicesService } from '../invoices/invoices.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get(':id/invoice')
  invoice(@Param('id') id: string) {
    return this.invoicesService.downloadUrl(id);
  }
}</code></pre>
<p>Register <code>OrdersController</code>, <code>OrdersService</code> and <code>InvoicesService</code> in an <code>OrdersModule</code>. In a real app, the endpoint also checks that the invoice belongs to the signed-in customer, for instance with a policy from the <a href="#/security/authorization">authorization</a> tutorial. The link itself needs no check: whoever holds it may download that one file until it expires.</p>
<h2 id="serve-signed-urls-in-development">Serve signed URLs in development</h2>
<p>With a local disk, the signed link points at the app itself, <code>http://localhost:3000/files?key=…&amp;expires=…&amp;signature=…</code>, so the app needs a route that verifies and serves it:</p>
<pre data-lang='typescript title="files/files.controller"'><code>import { Controller, Get, Req, Res } from '@nestjs/common';
import { serveSignedUrl, StorageDisk } from '@nestjs/storage';
import type { Request, Response } from 'express';

/**
 * Serves the private disk's signed URLs when it is a local disk. With S3, the URLs point at
 * the bucket and this route answers 404.
 */
@Controller('files')
export class FilesController {
  constructor(private readonly storageDisk: StorageDisk) {}

  @Get()
  download(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return serveSignedUrl(this.storageDisk, { req, res });
  }
}</code></pre>
<p><code>serveSignedUrl()</code> checks the signature, the expiry and the method, then answers like <code>serveFile()</code>, with the file name the link was signed with. The signature covers the route (<code>baseUrl</code>), the key, the expiry and the file name, so changing any of them is a <code>403 Invalid signed URL</code>, a link past its expiry is a <code>403 The signed URL has expired</code>, and a link issued for one disk's route is refused by another's, even when both use the same signing key. Download managers can resume a large file with <code>Range</code> requests.</p>
<p>Register the controller in a <code>FilesModule</code>, and import it in <code>AppModule</code> along with the other features:</p>
<pre data-lang='typescript title="app.module.ts"'><code>import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { StorageModule } from '@nestjs/storage';
import configuration from './config/configuration.js';
import { FilesModule } from './files/files.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { ProductsModule } from './products/products.module.js';
import { createStorageOptions } from './storage/storage.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    StorageModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createStorageOptions,
    }),
    ProductsModule,
    OrdersModule,
    FilesModule,
  ],
})
export class AppModule {}</code></pre>
<p>The route stays in the app in production. There, the private disk is an S3 disk whose signed URLs point at the bucket, so <code>serveSignedUrl()</code> has nothing to serve and answers <code>404</code>.</p>
<h2 id="upload-straight-to-storage-from-the-mobile-app">Upload straight to storage from the mobile app</h2>
<p>The warehouse team photographs products with the mobile app. Photos are large, and phones are often on slow connections, so an upload through the API would hold a connection and a request for as long as it takes. Instead, the app asks the API for an upload URL, sends the photo straight to storage, and then tells the API it is done:</p>
<ol>
<li><code>POST /products/:id/photo/uploads</code> with the photo's type and size returns a signed upload URL.</li>
<li>The app sends the photo to that URL with <code>PUT</code>.</li>
<li><code>PUT /products/:id/photo</code> with the upload's key makes it the product's photo.</li>
</ol>
<p>The upload goes to the private disk, under <code>incoming/</code>, because the API hasn't looked at it yet. Only after checking it does the API copy it to the photos disk:</p>
<pre data-lang='typescript title="products/photos.service"'><code>@Injectable()
export class PhotosService {
  constructor(
    private readonly productsService: ProductsService,
    @InjectDisk('photos') private readonly photos: StorageDisk,
    @InjectDisk('private') private readonly uploads: StorageDisk,
  ) {}

  // ...

  async createUpload(productId: string, contentType: string, size: number) {
    this.productsService.findOne(productId);
    if (!PHOTO_TYPES.includes(contentType)) {
      throw new UnsupportedMediaTypeException(\`A photo must be one of: \${PHOTO_TYPES.join(', ')}\`);
    }
    if (!Number.isSafeInteger(size) || size &lt; 1 || size &gt; MAX_PHOTO_SIZE) {
      throw new BadRequestException(\`size must be between 1 and \${MAX_PHOTO_SIZE} bytes\`);
    }
    // Private until checked; the product id in the key ties the upload to this product
    const key = \`incoming/\${productId}/\${randomUUID()}\`;
    const upload = await this.uploads.signedUpload(key, { contentType, contentLength: size, expiresIn: '10m' });
    return { key, ...upload };
  }

  async completeUpload(productId: string, key: string) {
    this.productsService.findOne(productId);
    // Only keys this endpoint handed out for this product: never copy an arbitrary private
    // file (an invoice) to the public photos disk.
    const prefix = \`incoming/\${productId}/\`;
    if (typeof key !== 'string' || !key.startsWith(prefix) || !/^[0-9a-f-]{36}$/.test(key.slice(prefix.length))) {
      throw new BadRequestException('Unknown upload');
    }
    const file = await this.uploads.stat(key).catch((error: unknown) =&gt; {
      if (error instanceof StorageFileNotFoundError) {
        throw new BadRequestException('Upload the file first');
      }
      throw error;
    });
    if (file.size &gt; MAX_PHOTO_SIZE) {
      await this.uploads.delete(key);
      throw new PayloadTooLargeException('File too large');
    }
    // The client chose the Content-Type: check what the bytes are
    const head = await this.uploads.get(key, { range: { start: 0, end: 15 } });
    const type = detectContentType(await buffer(head.body));
    if (!type || !PHOTO_TYPES.includes(type)) {
      await this.uploads.delete(key);
      throw new UnsupportedMediaTypeException(\`A photo must be one of: \${PHOTO_TYPES.join(', ')}\`);
    }
    // Stream it from the private disk to the public one
    const photoKey = \`\${randomUUID()}\${EXTENSIONS[type]}\`;
    const { body } = await this.uploads.get(key);
    await this.photos.put(photoKey, body, {
      contentType: type,
      contentLength: file.size,
      cacheControl: PHOTO_CACHE_CONTROL,
    });
    await this.uploads.delete(key);
    return this.replace(productId, photoKey);
  }
}</code></pre>
<p><code>signedUpload()</code> returns the URL, the method (<code>PUT</code>), the headers the client must send, and when the URL expires. The URL is signed for exactly the declared content type and size: a different <code>Content-Type</code>, or a body of another length, is refused by the storage (<code>403</code>), so the app can't send a 2 GB video where it announced a 2 MB photo.</p>
<p>The declared type is still the client's claim. <code>completeUpload()</code> therefore treats the upload as untrusted:</p>
<ul>
<li><strong>The key must be one it handed out for this product.</strong> Without that check, a client could submit <code>invoices/ord_1000.pdf</code> and have the API copy someone's invoice to the public photos disk.</li>
<li><strong>The size is checked again</strong> with <code>stat()</code>, which returns the file's metadata without its body.</li>
<li><strong>The bytes are checked</strong> by reading only the first 16, with a ranged <code>get()</code>, and passing them to <code>detectContentType()</code>, which recognizes JPEG, PNG, GIF, WebP, AVIF, HEIC and PDF.</li>
</ul>
<p>Only then is the photo streamed from one disk to the other: <code>get()</code> returns the body as a Node stream, and <code>put()</code> accepts it, so the file never sits in memory whole. On S3, that is a download and an upload through the API instance, which is fine for photos; for very large files, you would process them where they are, for instance with a job.</p>
<p>The two routes in the controller pass the request on:</p>
<pre data-lang='typescript title="products/photos.controller"'><code>// The mobile app asks for an upload URL, sends the photo there, then submits its key
@Post('products/:id/photo/uploads')
createUpload(@Param('id') id: string, @Body() body: { contentType: string; size: number }) {
  return this.photosService.createUpload(id, body.contentType, body.size);
}

@Put('products/:id/photo')
completeUpload(@Param('id') id: string, @Body('key') key: string) {
  return this.photosService.completeUpload(id, key);
}</code></pre>
<p>With a local disk, the upload URL points at the app again, so <code>FilesController</code> receives the <code>PUT</code> too. <code>receiveSignedUpload()</code> does what S3 does with a presigned URL: it checks the signature, the expiry, the content type and the length, and streams the body onto the disk:</p>
<pre data-lang='typescript title="files/files.controller"'><code>import { Controller, Get, Put, Req, Res } from '@nestjs/common';
import { receiveSignedUpload, serveSignedUrl, StorageDisk } from '@nestjs/storage';
import type { Request, Response } from 'express';

/**
 * Serves the private disk's signed URLs when it is a local disk. With S3, the URLs point at
 * the bucket and this route answers 404.
 */
@Controller('files')
export class FilesController {
  constructor(private readonly storageDisk: StorageDisk) {}

  @Get()
  download(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return serveSignedUrl(this.storageDisk, { req, res });
  }

  @Put()
  upload(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return receiveSignedUpload(this.storageDisk, { req, res });
  }
}</code></pre>
<blockquote>
<p><strong>Hint</strong> On Fastify, the upload's body must reach the handler unread. Fastify only parses JSON and plain text by default and answers other content types with <code>415</code>, so register a catch-all parser that leaves the body alone: <code>app.getHttpAdapter().getInstance().addContentTypeParser('*', (req, payload, done) =&gt; done(null))</code>.</p>
</blockquote>
<p>Uploads that are never completed stay under <code>incoming/</code>. On S3, a lifecycle rule deletes them after a day (see the production checklist).</p>
<h2 id="use-s3-or-r2-in-production">Use S3 or R2 in production</h2>
<p>In production, both disks become S3 disks. A local disk can't serve there: a container's file system is discarded when the task is replaced (a deploy, a scale-in, a failed node), taking the files with it, and other instances can't read them. Only the factory changes; every service, controller and signed URL keeps working:</p>
<pre data-lang='typescript title="storage/storage.config"'><code>import { ConfigService } from '@nestjs/config';
import { LocalDisk, S3Disk, type StorageModuleOptions } from '@nestjs/storage';

export function createStorageOptions(config: ConfigService): StorageModuleOptions {
  if (config.get('storage.driver') === 's3') {
    const s3 = {
      endpoint: config.get&lt;string&gt;('storage.s3.endpoint'),
      region: config.getOrThrow&lt;string&gt;('storage.s3.region'),
    };
    return {
      default: 'private',
      disks: {
        photos: new S3Disk({
          ...s3,
          bucket: config.getOrThrow&lt;string&gt;('storage.s3.photosBucket'),
          publicUrl: config.getOrThrow&lt;string&gt;('storage.s3.photosUrl'),
        }),
        private: new S3Disk({
          ...s3,
          bucket: config.getOrThrow&lt;string&gt;('storage.s3.privateBucket'),
        }),
      },
    };
  }

  // ... the local disks from before
}</code></pre>
<p><code>S3Disk</code> reads credentials from the standard <code>AWS_ACCESS_KEY_ID</code>, <code>AWS_SECRET_ACCESS_KEY</code> and <code>AWS_SESSION_TOKEN</code> variables, unless you pass <code>credentials</code>, either an object or a function that returns them (called before every request, for credentials that rotate). Without credentials, the app doesn't start. The same class covers several services:</p>
<table>
<thead>
<tr>
<th>Service</th>
<th>Settings</th>
</tr>
</thead>
<tbody><tr>
<td>AWS S3</td>
<td><code>region</code>, such as <code>eu-central-1</code>. No <code>endpoint</code></td>
</tr>
<tr>
<td>Cloudflare R2</td>
<td><code>endpoint: 'https://&lt;account id&gt;.r2.cloudflarestorage.com'</code>, <code>region: 'auto'</code></td>
</tr>
<tr>
<td>MinIO</td>
<td><code>endpoint: 'http://minio:9000'</code>, <code>forcePathStyle: true</code></td>
</tr>
<tr>
<td>Backblaze B2</td>
<td><code>endpoint: 'https://s3.&lt;region&gt;.backblazeb2.com'</code>, <code>region</code></td>
</tr>
<tr>
<td>Google Cloud Storage</td>
<td><code>endpoint: 'https://storage.googleapis.com'</code>, HMAC keys as credentials, <code>batchDelete: false</code></td>
</tr>
</tbody></table>
<p>With S3, <code>signedUrl()</code> and <code>signedUpload()</code> return presigned URLs, signed with the credentials, which the bucket verifies itself: the app's <code>/files</code> route isn't involved. <code>url()</code> returns URLs under <code>publicUrl</code>, typically a CDN or R2's public bucket domain in front of the photos bucket.</p>
<p>Uploads stream to S3 too. A file up to 8 MiB goes up in one request; a longer one, or a stream whose length isn't known, goes up as a multipart upload, four 8 MiB parts at a time, and is aborted if anything fails, so a failed upload never becomes a file. Requests that fail with a network error, a timeout, throttling (<code>429</code>, <code>SlowDown</code>) or a <code>5xx</code> are retried with backoff, up to 3 attempts in all. <code>multipart</code>, <code>retry</code> and <code>timeout</code> tune this per disk. <code>retry</code> is a number of attempts, <code>false</code> for a single one, or an object: <code>attempts</code>, <code>backoff</code> (<code>delay</code>, <code>factor</code>, <code>maxDelay</code> and <code>jitter</code>, or a function of the attempt and the error that returns the wait) and <code>retryIf(error, attempt)</code>, which returns <code>false</code> to stop retrying.</p>
<blockquote>
<p><strong>Hint</strong> Every S3 request is signed with Signature Version 4, implemented on <code>node:crypto</code>. It is checked against the AWS Signature Version 4 test suite and the examples in the Amazon S3 API reference, so there is no AWS SDK to install.</p>
</blockquote>
<h2 id="try-it">Try it</h2>
<p>Start the app with a signing key, in a directory with a <code>kibble.png</code>, a <code>scratching-post.jpg</code> and a <code>notes.txt</code>:</p>
<pre data-lang="bash"><code>$ export STORAGE_SIGNING_KEY=$(openssl rand -hex 32)
$ npm run start</code></pre>
<p>Upload a photo. Then try a text file declared as an image, which the app refuses without storing it:</p>
<pre data-lang="bash"><code>$ curl -F photo=@kibble.png localhost:3000/products/salmon-kibble-2kg/photo
{"id":"salmon-kibble-2kg","photoUrl":"http://localhost:3000/photos/b098be38-74b4-427a-8239-0ab3dc3a31d2.png"}

$ curl -F 'photo=@notes.txt;type=image/png' localhost:3000/products/salmon-kibble-2kg/photo
{"message":"File type not allowed. Allowed types: image/jpeg, image/png, image/webp","error":"Unsupported Media Type","statusCode":415}</code></pre>
<p>Fetch a photo's headers:</p>
<pre data-lang="bash"><code>$ PHOTO=$(curl -s -F photo=@kibble.png localhost:3000/products/salmon-kibble-2kg/photo | jq -r .photoUrl)
$ curl -sI "$PHOTO" | grep -iE '^(content-|cache-control|x-content)'
X-Content-Type-Options: nosniff
Cache-Control: public, max-age=31536000, immutable
Content-Type: image/png
Content-Disposition: inline; filename="fc54756b-b451-41a8-82c9-2b979f99849a.png"
Content-Length: 70</code></pre>
<p>Get a signed link to an invoice, download it, and try the same link for another order:</p>
<pre data-lang="bash"><code>$ curl localhost:3000/orders/ord_1000/invoice
{"url":"http://localhost:3000/files?key=invoices%2Ford_1000.pdf&amp;expires=1790319338&amp;disposition=attachment%3B+filename%3D%22invoice-ord_1000.pdf%22&amp;signature=w1O_KuRThM1epUeyqpsbXNGfECkQ9605tZzNjVFMsy8"}

$ INVOICE=$(curl -s localhost:3000/orders/ord_1000/invoice | jq -r .url)
$ curl -sOJ "$INVOICE"
$ head -c 8 invoice-ord_1000.pdf
%PDF-1.7

$ curl "\${INVOICE/ord_1000/ord_1001}"
{"message":"Invalid signed URL","error":"Forbidden","statusCode":403}</code></pre>
<p>Finally, upload a photo the way the mobile app does. Ask for an upload URL, send the file there, and submit its key:</p>
<pre data-lang="bash"><code>$ curl -s localhost:3000/products/sisal-scratching-post/photo/uploads --json "{\\"contentType\\":\\"image/jpeg\\",\\"size\\":$(wc -c &lt; scratching-post.jpg)}" | tee upload.json | jq
{
  "key": "incoming/sisal-scratching-post/7fe80da3-4710-4940-a904-4a1756280440",
  "url": "http://localhost:3000/files?key=incoming%2Fsisal-scratching-post%2F7fe80da3-4710-4940-a904-4a1756280440&amp;expires=1790319638&amp;method=PUT&amp;type=image%2Fjpeg&amp;length=2011&amp;signature=vx-LwzqLUUeTQevHKTDjguRTM3c_FWOjCbik1Uo6Ojg",
  "method": "PUT",
  "headers": {
    "content-type": "image/jpeg"
  },
  "expiresAt": "2026-09-25T07:00:38.736Z"
}

$ curl -T scratching-post.jpg -H 'content-type: image/jpeg' "$(jq -r .url upload.json)"
{"key":"incoming/sisal-scratching-post/7fe80da3-4710-4940-a904-4a1756280440","size":2011,"contentType":"image/jpeg","etag":"\\"7db-65c4922577c58\\""}

$ curl -X PUT localhost:3000/products/sisal-scratching-post/photo --json "$(jq -c '{key}' upload.json)"
{"id":"sisal-scratching-post","photoUrl":"http://localhost:3000/photos/5329e44d-7a45-49a5-96eb-6ea0016da7eb.jpg"}</code></pre>
<p>The files are in <code>storage/photos</code> and <code>storage/private</code>, as plain files: <code>storage/private/invoices/ord_1000.pdf</code> is the invoice. The <code>.nest-storage</code> folder in each holds temporary files during writes, and the metadata that a file name can't carry.</p>
<h2 id="testing">Testing</h2>
<p><code>InMemoryDisk</code> keeps files in memory and behaves like the other disks: the same key rules, ranges, listings, metadata and signed URLs. Like S3, it can hold both <code>a</code> and <code>a/b</code>, which a local disk refuses with <code>StorageKeyConflictError</code>. In an end-to-end test, replace the disks by overriding <code>STORAGE_MODULE_OPTIONS</code>, the options the factory would have returned:</p>
<pre data-lang='typescript title="test/photos.e2e-spec"'><code>import type { INestApplication } from '@nestjs/common';
import { InMemoryDisk, STORAGE_MODULE_OPTIONS } from '@nestjs/storage';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex');

describe('Product photos', () =&gt; {
  let app: INestApplication;
  const photos = new InMemoryDisk({ publicUrl: 'https://photos.example.com' });
  const files = new InMemoryDisk({
    signedUrls: { baseUrl: 'https://api.example.com/files', keys: ['test-signing-key-0123456789abcdef'] },
  });

  beforeAll(async () =&gt; {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(STORAGE_MODULE_OPTIONS)
      .useValue({ default: 'private', disks: { photos, private: files } })
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() =&gt; app.close());
  beforeEach(() =&gt; photos.clear());

  it('stores the photo and returns its public URL', async () =&gt; {
    const res = await request(app.getHttpServer())
      .post('/products/salmon-kibble-2kg/photo')
      .attach('photo', PNG, 'photo.png')
      .expect(201);

    const [key] = photos.keys();
    expect(res.body.photoUrl).toBe(\`https://photos.example.com/\${key}\`);
    expect(await photos.getBuffer(key)).toEqual(PNG);
  });

  it('refuses a file that is not an image', async () =&gt; {
    await request(app.getHttpServer())
      .post('/products/salmon-kibble-2kg/photo')
      .attach('photo', Buffer.from('&lt;html&gt;&lt;/html&gt;'), 'photo.png')
      .expect(415);

    expect(photos.keys()).toEqual([]);
  });
});</code></pre>
<p>The overridden options replace the factory's result, so the test needs no signing key and touches no file system. <code>keys()</code> lists what a disk holds and <code>clear()</code> empties it. The upload goes through multer and <code>uploadToDisk()</code> as in production; only the place the bytes land differs.</p>
<p>To test what reaches a real file system, use a <code>LocalDisk</code> on a temporary directory instead. For S3-specific behavior, such as presigned URLs or multipart uploads, point an <code>S3Disk</code> at MinIO or another S3-compatible server running locally.</p>
<h2 id="production-checklist">Production checklist</h2>
<ul>
<li><strong>Keep public and private files in separate buckets.</strong> Give the photos bucket public read access, or put a CDN in front of it and point <code>publicUrl</code> at the CDN. Keep the private bucket fully private: invoices and uploads are only reachable through signed URLs. There is no per-file public flag, because new S3 buckets have object ACLs disabled, and a flag on one file is easy to get wrong.</li>
<li><strong>Expire abandoned uploads.</strong> Add a lifecycle rule to the private bucket that deletes objects under <code>incoming/</code> after a day, and one that aborts incomplete multipart uploads after a day.</li>
<li><strong>Allow direct uploads from browsers with CORS.</strong> The mobile app doesn't need it, but a web page that sends a <code>PUT</code> to a presigned URL does: allow <code>PUT</code> from your site's origin, with the <code>Content-Type</code> header.</li>
<li><strong>Grant the app only what it uses.</strong> An IAM policy with <code>s3:GetObject</code>, <code>s3:PutObject</code>, <code>s3:DeleteObject</code> and <code>s3:ListBucket</code> on the two buckets is enough. Keep <code>s3:ListBucket</code>: without it, S3 answers a request for a missing file with <code>403</code> instead of <code>404</code>, and <code>exists()</code> fails instead of returning <code>false</code>. For short-lived credentials, pass a <code>credentials</code> function that returns them.</li>
<li><strong>Encrypt at rest.</strong> S3 encrypts new objects by default; for a KMS key of your own, set <code>serverSideEncryption: 'aws:kms'</code> and <code>kmsKeyId</code> on the disk. R2 always encrypts.</li>
<li><strong>Keep links short-lived.</strong> Five minutes is plenty for a link a user clicks right away. A signed URL can't be revoked: it stays valid until it expires (or, on S3, until the credentials that signed it expire or lose access), so whoever it leaks to can use it until then.</li>
<li><strong>Set a signing key per environment</strong> for local disks (development and CI), from a secret, with at least 32 characters, and rotate it by putting the new key first in <code>keys</code>.</li>
<li><strong>Don't use a local disk in production.</strong> Files written to a container's disk vanish when the task is replaced, and other instances can't read them. Use S3, R2 or another object store (see <a href="#/application/file-storage#use-s3-or-r2-in-production">Use S3 or R2 in production</a>); local disks are for development and tests, and the module logs a warning at startup when it finds one with <code>NODE_ENV=production</code>.</li>
<li><strong>Treat every key built from user input with care.</strong> Keys are validated on every disk (no <code>..</code>, no absolute paths, no control characters), so user input can't escape a disk, but it can still name any file on it. Build keys from ids you control, as the upload endpoints above do.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="module-options">Module options</h3>
<p><code>StorageModule.forRoot()</code> takes these options, and a <code>forRootAsync()</code> factory returns <code>default</code> and disk instances. Disk classes, <code>imports</code> and <code>isGlobal</code> sit next to <code>useFactory</code>, <code>useClass</code> or <code>useExisting</code>. The options are provided as <code>STORAGE_MODULE_OPTIONS</code>.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>disks</code></td>
<td>none (required)</td>
<td>Disks by name: instances, or <code>StorageDisk</code> classes that Nest instantiates, which can inject. See <a href="#/application/file-storage#configure-the-disks">Configure the disks</a>.</td>
</tr>
<tr>
<td><code>default</code></td>
<td>the only disk</td>
<td>The disk that <code>StorageDisk</code> and <code>storage.disk()</code> resolve to. Required with more than one disk.</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>none</td>
<td>Modules whose exports the disk classes inject.</td>
</tr>
<tr>
<td><code>isGlobal</code></td>
<td><code>true</code></td>
<td>Registers <code>Storage</code>, <code>StorageDisk</code> and the named disks globally.</td>
</tr>
</tbody></table>
<h3 id="disk-methods">Disk methods</h3>
<p>Every disk has the same methods, key rules and errors. Every method that does I/O takes an optional <code>signal</code>, an <code>AbortSignal</code>: the call rejects with its reason, and <code>S3Disk</code> stops retrying. Aborting after <code>get()</code> has resolved ends the <code>body</code> stream with the reason. A key is a relative, <code>/</code>-separated path of at most 1024 UTF-8 bytes, without empty, <code>.</code> or <code>..</code> segments, backslashes or control characters.</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>put(key, body, options)</code></td>
<td>Writes a file atomically. Options: <code>contentType</code> (inferred from the extension by default), <code>cacheControl</code>, <code>contentDisposition</code>, <code>metadata</code> (string values, 2 KB in total), <code>contentLength</code>, <code>signal</code>. Resolves to <code>key</code>, <code>size</code>, <code>contentType</code> and <code>etag</code>.</td>
</tr>
<tr>
<td><code>get(key, options)</code></td>
<td>The file's metadata and its <code>body</code> as a Node stream. <code>range</code> takes <code>start</code> and an inclusive <code>end</code>, or <code>suffix</code>. Also <code>signal</code>.</td>
</tr>
<tr>
<td><code>getBuffer(key, options)</code>, <code>getText(key, options)</code></td>
<td>The whole file. Option: <code>signal</code>.</td>
</tr>
<tr>
<td><code>stat(key, options)</code>, <code>exists(key, options)</code></td>
<td>The metadata without the body, or whether the file exists. Option: <code>signal</code>.</td>
</tr>
<tr>
<td><code>delete(keys, options)</code></td>
<td>One key or an array. Missing keys are ignored. Option: <code>signal</code>; an abort stops between keys and keeps what was already deleted.</td>
</tr>
<tr>
<td><code>list(options)</code>, <code>listAll(options)</code></td>
<td>A page of <code>key</code>, <code>size</code>, <code>lastModified</code> and <code>etag</code> in UTF-8 byte order, with a <code>cursor</code>. Options: <code>prefix</code>, <code>cursor</code>, <code>limit</code> (up to 1000, the default), <code>signal</code>. <code>listAll()</code> iterates every page.</td>
</tr>
<tr>
<td><code>copy(from, to, options)</code>, <code>move(from, to, options)</code></td>
<td>Within the disk, metadata included. Option: <code>signal</code>; an abort stops only before anything changes.</td>
</tr>
<tr>
<td><code>url(key)</code></td>
<td>The public URL under <code>publicUrl</code>. Throws without one.</td>
</tr>
<tr>
<td><code>signedUrl(key, options)</code></td>
<td>A download link. Options: <code>expiresIn</code> (default 15 minutes, at most 7 days), <code>filename</code>, <code>disposition</code>. See <a href="#/application/file-storage#keep-invoices-private">Keep invoices private</a>.</td>
</tr>
<tr>
<td><code>signedUpload(key, options)</code></td>
<td><code>url</code>, <code>method</code> (<code>PUT</code>), <code>headers</code> and <code>expiresAt</code> for a direct upload. Options: <code>contentType</code> (required), <code>contentLength</code>, <code>expiresIn</code>. See <a href="#/application/file-storage#upload-straight-to-storage-from-the-mobile-app">Upload straight to storage from the mobile app</a>.</td>
</tr>
</tbody></table>
<h3 id="disks">Disks</h3>
<table>
<thead>
<tr>
<th>Disk</th>
<th>Options</th>
</tr>
</thead>
<tbody><tr>
<td><code>LocalDisk</code></td>
<td><code>root</code> (required, created at startup), <code>publicUrl</code>, <code>signedUrls</code>. For development and tests. <code>path(key)</code> returns a file's absolute path.</td>
</tr>
<tr>
<td><code>S3Disk</code></td>
<td><code>bucket</code> (required), <code>region</code>, <code>endpoint</code>, <code>forcePathStyle</code>, <code>credentials</code>, <code>prefix</code>, <code>serverSideEncryption</code>, <code>kmsKeyId</code>, <code>multipart</code>, <code>retry</code>, <code>timeout</code>, <code>batchDelete</code>, <code>fetch</code>, <code>publicUrl</code>. See <a href="#/application/file-storage#use-s3-or-r2-in-production">Use S3 or R2 in production</a>.</td>
</tr>
<tr>
<td><code>InMemoryDisk</code></td>
<td><code>publicUrl</code>, <code>signedUrls</code>. For tests, with <code>keys()</code> and <code>clear()</code>. See <a href="#/application/file-storage#testing">Testing</a>.</td>
</tr>
</tbody></table>
<p><code>signedUrls</code> takes <code>baseUrl</code>, the route that serves the URLs, and <code>keys</code>, signing keys of at least 32 characters. The first key signs, and all of them verify. <code>S3Disk</code> defaults: <code>region</code> from <code>AWS_REGION</code>, then <code>AWS_DEFAULT_REGION</code>, then <code>us-east-1</code>; credentials from <code>AWS_ACCESS_KEY_ID</code>, <code>AWS_SECRET_ACCESS_KEY</code> and <code>AWS_SESSION_TOKEN</code>; <code>multipart</code> with a <code>partSize</code> of 8 MiB and a <code>concurrency</code> of 4; <code>retry: 3</code>, with backoff from 100 ms doubling to 20 seconds, with full jitter; no <code>timeout</code>; <code>batchDelete: true</code>.</p>
<h3 id="http-helpers">HTTP helpers</h3>
<table>
<thead>
<tr>
<th>Helper</th>
<th>Options</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>uploadToDisk(options)</code></td>
<td><code>disk</code> (a name or an instance, default the default disk), <code>contentTypes</code>, <code>detectContentType</code>, <code>contentTypeSampleBytes</code> (default 4 KiB, from 1 byte to 64 KiB, requires <code>detectContentType</code>), <code>cacheControl</code>, <code>key</code>, <code>metadata</code></td>
<td>A storage engine for <code>FileInterceptor()</code>. <code>key</code> and <code>metadata</code> are functions of the file and the request. <code>detectContentType(bytes, file)</code> returns the type of a file the built-in detection doesn't recognize, or <code>undefined</code>, and may return a promise. See <a href="#/application/file-storage#upload-product-photos">Upload product photos</a> and <a href="#/application/file-storage#accept-csv-and-other-text-formats">Accept CSV and other text formats</a>.</td>
</tr>
<tr>
<td><code>serveFile(disk, key, options)</code></td>
<td><code>res</code> (required), <code>req</code>, <code>disposition</code> (default <code>attachment</code>), <code>filename</code>, <code>cacheControl</code></td>
<td>Streams a file as the response, with <code>Range</code> and <code>If-None-Match</code> support when given <code>req</code>.</td>
</tr>
<tr>
<td><code>serveSignedUrl(disk, options)</code></td>
<td><code>req</code>, <code>res</code>, <code>cacheControl</code></td>
<td>Verifies and serves an app-served signed download URL. See <a href="#/application/file-storage#serve-signed-urls-in-development">Serve signed URLs in development</a>.</td>
</tr>
<tr>
<td><code>receiveSignedUpload(disk, options)</code></td>
<td><code>req</code>, <code>res</code>, <code>maxSize</code></td>
<td>Verifies an app-served signed upload URL and streams the <code>PUT</code> body onto the disk. <code>maxSize</code> limits uploads signed without a <code>contentLength</code>.</td>
</tr>
<tr>
<td><code>detectContentType(bytes)</code></td>
<td>none</td>
<td>The type of a file from its first 16 bytes: JPEG, PNG, GIF, WebP, AVIF, HEIC or PDF, else <code>undefined</code>. It's the built-in detection <code>uploadToDisk()</code> runs, and knows nothing of the <code>detectContentType</code> option.</td>
</tr>
</tbody></table>
<h3 id="errors">Errors</h3>
<p>Every error extends <code>StorageError</code>. Outside the HTTP helpers, they aren't <code>HttpException</code>s, so map them in your own code where they mean something to your API.</p>
<table>
<thead>
<tr>
<th>Error</th>
<th><code>status</code></th>
<th>When</th>
</tr>
</thead>
<tbody><tr>
<td><code>StorageFileNotFoundError</code></td>
<td>404</td>
<td><code>get()</code>, <code>stat()</code>, <code>copy()</code> or <code>move()</code> of a missing key. Has <code>key</code>.</td>
</tr>
<tr>
<td><code>StorageInvalidKeyError</code></td>
<td>400</td>
<td>A key that breaks the key rules. Has <code>reason</code>.</td>
</tr>
<tr>
<td><code>StorageBodyLengthError</code></td>
<td>400</td>
<td>The body didn't match <code>contentLength</code>. Has <code>expected</code> and <code>received</code>.</td>
</tr>
<tr>
<td><code>StorageRangeNotSatisfiableError</code></td>
<td>416</td>
<td>A range that starts past the end of the file. Has <code>size</code>.</td>
</tr>
<tr>
<td><code>StorageKeyConflictError</code></td>
<td>409</td>
<td>A local disk can't hold both <code>a</code> and <code>a/b</code>.</td>
</tr>
<tr>
<td><code>StorageSignedUrlError</code></td>
<td>403</td>
<td>A signed URL failed verification. <code>reason</code> is <code>missing</code>, <code>invalid</code>, <code>expired</code> or <code>method</code>.</td>
</tr>
<tr>
<td><code>StorageServiceError</code></td>
<td>none</td>
<td>The object store refused or failed. Has <code>code</code> (such as <code>AccessDenied</code> or <code>SlowDown</code>), <code>upstreamStatus</code>, <code>requestId</code> and <code>operation</code>.</td>
</tr>
</tbody></table>
`
})
