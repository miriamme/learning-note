registerDocument("/openapi/decorators", {
  ko: `<p>모든 OpenAPI 데코레이터는 코어 데코레이터에서 그들을 구별하는 <code>Api</code> 접두사가 있습니다. 아래 표는 내보내기 데코레이터, 각 하나가 적용될 수 있는 수준과 함께.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>@ApiBasicAuth()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiBearerAuth()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiBody()</code></td>
<td>메서드</td>
</tr>
<tr>
<td><code>@ApiConsumes()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiCookieAuth()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiExcludeController()</code></td>
<td>컨트롤러</td>
</tr>
<tr>
<td><code>@ApiExcludeEndpoint()</code></td>
<td>메서드</td>
</tr>
<tr>
<td><code>@ApiDefaultGetter()</code></td>
<td>메서드</td>
</tr>
<tr>
<td><code>@ApiExtension()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiExtraModels()</code></td>
<td>방법 / 컨트롤러 / 모델</td>
</tr>
<tr>
<td><code>@ApiHeader()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiHeaders()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiHideProperty()</code></td>
<td>모델</td>
</tr>
<tr>
<td><code>@ApiIncludeEndpoint()</code></td>
<td>메서드</td>
</tr>
<tr>
<td><code>@ApiLink()</code></td>
<td>메서드</td>
</tr>
<tr>
<td><code>@ApiOAuth2()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiOperation()</code></td>
<td>메서드</td>
</tr>
<tr>
<td><code>@ApiParam()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiProduces()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiSchema()</code></td>
<td>모델</td>
</tr>
<tr>
<td><code>@ApiProperty()</code></td>
<td>모델</td>
</tr>
<tr>
<td><code>@ApiPropertyOptional()</code></td>
<td>모델</td>
</tr>
<tr>
<td><code>@ApiQuery()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiResponse()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiResponseProperty()</code></td>
<td>모델</td>
</tr>
<tr>
<td><code>@ApiSecurity()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiTags()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiCallbacks()</code></td>
<td>방법 / 컨트롤러</td>
</tr>
<tr>
<td><code>@ApiWebhook()</code></td>
<td>메서드</td>
</tr>
</tbody></table>
<p>짧은 응답 데코레이터 (예 : <code>@ApiOkResponse()</code> 및 <code>@ApiNotFoundResponse()</code>, 작업 장에 나열)는 <code>@ApiResponse()</code>와 같은 수준에서 적용 할 수 있습니다. <a href="#/openapi/operations#responses">↗ operations</a></p>
`,
  en: `<p>All OpenAPI decorators have an <code>Api</code> prefix to distinguish them from the core decorators. The table below lists the exported decorators, along with the level at which each one can be applied.</p>
<table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>@ApiBasicAuth()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiBearerAuth()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiBody()</code></td>
<td>Method</td>
</tr>
<tr>
<td><code>@ApiConsumes()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiCookieAuth()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiExcludeController()</code></td>
<td>Controller</td>
</tr>
<tr>
<td><code>@ApiExcludeEndpoint()</code></td>
<td>Method</td>
</tr>
<tr>
<td><code>@ApiDefaultGetter()</code></td>
<td>Method</td>
</tr>
<tr>
<td><code>@ApiExtension()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiExtraModels()</code></td>
<td>Method / Controller / Model</td>
</tr>
<tr>
<td><code>@ApiHeader()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiHeaders()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiHideProperty()</code></td>
<td>Model</td>
</tr>
<tr>
<td><code>@ApiIncludeEndpoint()</code></td>
<td>Method</td>
</tr>
<tr>
<td><code>@ApiLink()</code></td>
<td>Method</td>
</tr>
<tr>
<td><code>@ApiOAuth2()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiOperation()</code></td>
<td>Method</td>
</tr>
<tr>
<td><code>@ApiParam()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiProduces()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiSchema()</code></td>
<td>Model</td>
</tr>
<tr>
<td><code>@ApiProperty()</code></td>
<td>Model</td>
</tr>
<tr>
<td><code>@ApiPropertyOptional()</code></td>
<td>Model</td>
</tr>
<tr>
<td><code>@ApiQuery()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiResponse()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiResponseProperty()</code></td>
<td>Model</td>
</tr>
<tr>
<td><code>@ApiSecurity()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiTags()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiCallbacks()</code></td>
<td>Method / Controller</td>
</tr>
<tr>
<td><code>@ApiWebhook()</code></td>
<td>Method</td>
</tr>
</tbody></table>
<p>The shorthand response decorators (e.g., <code>@ApiOkResponse()</code> and <code>@ApiNotFoundResponse()</code>, listed in the <a href="#/openapi/operations#responses">operations</a> chapter) can be applied at the same levels as <code>@ApiResponse()</code>.</p>
`
})
