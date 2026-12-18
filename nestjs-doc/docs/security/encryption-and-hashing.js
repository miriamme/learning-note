registerDocument("/security/encryption-and-hashing", {
  ko: `<p><strong>Encryption</strong>은 인코딩 정보의 프로세스입니다. 이 과정은 ciphertext로 알려진 일반 텍스트로 알려진 정보의 원래 표현을 변환합니다. 이상적으로, 허가 된 당사자는 일반 텍스트로 다시 ciphertext를 deciphertext에 배치하고 원본 정보를 액세스 할 수 있습니다. 암호화는 방해를 방지하지 않지만, 불평한 콘텐츠를 Will-be interceptor에 파괴합니다. 암호화는 두 가지 방법 기능입니다. 암호화 된 것은 적절한 키로 해독 될 수 있습니다.</p>
<p><strong>Hashing</strong>은 주어진 키로 변환하는 과정입니다. 해시 함수는 수학 알고리즘에 따라 새로운 가치를 생성합니다. 값이 해져지면 출력에서 입력으로 이동할 수 없습니다.</p>
<h2 id="encryption">암호화</h2>
<p>Node.js는 암호화 및 해독 문자열, 숫자, 버퍼, 스트림 등을 사용할 수 있는 내장 암호화 모듈을 제공합니다. Nest는 불필요한 요약을 도입하기 위해이 모듈의 상단에 추가 패키지를 제공하지 않습니다. <a href="https://nodejs.org/api/crypto.html">↗ crypto module</a></p>
<p>예를 들어, CTR 암호화 모드를 사용하는 AES (Advanced Encryption Standard) <code>'aes-256-ctr'</code> 알고리즘을 사용할 수 있습니다.</p>
<pre data-lang="typescript"><code>import { createCipheriv, randomBytes, scrypt } from 'node:crypto';
import { promisify } from 'node:util';

const iv = randomBytes(16);
const password = 'Password used to generate key';

// The key length is dependent on the algorithm.
// In this case for aes256, it is 32 bytes.
const key = (await promisify(scrypt)(password, 'salt', 32)) as Buffer;
const cipher = createCipheriv('aes-256-ctr', key, iv);

const textToEncrypt = 'Nest';
const encryptedText = Buffer.concat([
  cipher.update(textToEncrypt),
  cipher.final(),
]);</code></pre>
<p><code>encryptedText</code> 값을 해독하려면:</p>
<pre data-lang="typescript"><code>import { createDecipheriv } from 'node:crypto';

const decipher = createDecipheriv('aes-256-ctr', key, iv);
const decryptedText = Buffer.concat([
  decipher.update(encryptedText),
  decipher.final(),
]);</code></pre>
<h2 id="hashing">Hashing</h2>
<p>해시 암호로, <a href="#/security/authentication">@nestjs/authentication</a>에서 <code>PasswordHasher</code>을 사용합니다. <code>node:crypto</code>에서 암호화를 갖는 것은 OWASP가 권장하는 파라미터 (N=2^17, r=8, p=1: 약 128 MiB의 메모리 당 해시), libuv 스레드 풀에, 그래서 이벤트 루프를 차단하지 않고 네이티브 의존성을 필요로하지 않습니다. scrypt는 메모리 하드, 이는 bcrypt보다 훨씬 비싸게 GPU에 암호를 추측하는 것입니다.</p>
<p>애플리케이션 가져 오기 <code>AuthenticationModule</code>, <code>PasswordHasher</code>는 프로바이더이므로 암호를 저장하고 확인하는 곳을 주입하십시오.</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class CredentialsService {
  constructor(private readonly passwordHasher: PasswordHasher) {}

  async hashPassword(password: string) {
    return this.passwordHasher.hash(password);
  }

  async checkPassword(password: string, storedHash: string | undefined) {
    return this.passwordHasher.verify(password, storedHash);
  }
}</code></pre>
<ul>
<li><code>hash()</code>는 <code>$scrypt$ln=17,r=8,p=1$&lt;salt&gt;$&lt;hash&gt;</code>와 같은 자기 표절 문자열을 반환합니다. 매개 변수와 임의 소금은 해시로 저장되므로 다른 것을 계속하지 않습니다.</li>
<li><code>verify()</code>는 일정한 시간에 비교합니다. 알 수없는 사용자에 대한 <code>undefined</code>를 통과하십시오. 대신 더미 해시를 확인하고 응답 시간은 존재하지 않습니다. 계정이 존재하는 것을 밝혀야합니다.</li>
<li>암호는 유니코드 정상화 (NFKC)입니다. 해싱 전에 동일한 암호는 다른 키보드에 지정됩니다.</li>
<li><code>hash()</code>은 빈 암호를 거부하고 <code>RangeError</code>와 4 KiB 이상 하나, 그리고 <code>verify()</code>는 해싱없이 그들에게 <code>false</code> 답변. 최소 길이와 같은 다른 규칙은, 먼저 확인하는 것입니다.</li>
<li><code>needsRehash()</code>은 저장 한 해시가 현재 한 개보다 약한 매개 변수로 만들어졌다는 것을 알려줍니다. 성공적인 <code>verify()</code> 후 확인하고 일반 텍스트를 가지고있는 동안 새로운 해시를 저장하십시오.</li>
</ul>
<pre data-lang="typescript"><code>if (this.passwordHasher.needsRehash(storedHash)) {
  await this.usersRepository.updatePasswordHash(user.id, await this.passwordHasher.hash(password));
}</code></pre>
<p>단위의 <code>password</code> 선택권에서 비용 옵니다: 그것의 <code>logN</code>에 그것을 두배로 하는 18를 놓으십시오. 그것은 기억의 1개의 GiB의 천장이 있고 해시 당 16배 기본값 일, 그래서 8의 기본 <code>r</code>로, <code>logN</code>는 20에 멈추습니다; 해저가 창조될 때 던지는 모수, 그리고 저장한 해시는 결코 ve<code>r</code>ify로 만들었습니다. 모듈 밖에서 <code>new PasswordHasher()</code>로 한 명씩 만들 수 있습니다. 테스트에서, 더 싼 인스턴스는 스위트를 빠르고 유지, <code>logN</code> 세트 10.</p>
<blockquote>
<p><a href="https://www.npmjs.com/package/argon2">argon2</a> 또는 <a href="https://www.npmjs.com/package/bcrypt">bcrypt</a>, argon2 및 bcrypt 패키지를 사용한다면 Nest와 함께 작동 : <code>hash()</code> 및 <code>verify()</code> (argon2) 또는 <code>compare()</code> (bcrypt) 기능을 자신의 프로바이더로부터 호출하십시오. 둘 다 기본 모듈이며, bcrypt는 암호의 첫 번째 72 바이트만 읽습니다.</p>
</blockquote>
`,
  en: `<p><strong>Encryption</strong> is the process of encoding information. This process converts the original representation of the information, known as plaintext, into an alternative form known as ciphertext. Ideally, only authorized parties can decipher a ciphertext back to plaintext and access the original information. Encryption does not itself prevent interference, but it denies the intelligible content to a would-be interceptor. Encryption is a two-way function: what is encrypted can be decrypted with the proper key.</p>
<p><strong>Hashing</strong> is the process of converting a given key into another value. A hash function generates the new value according to a mathematical algorithm. Once a value has been hashed, it should be impossible to go from the output back to the input.</p>
<h2 id="encryption">Encryption</h2>
<p>Node.js provides a built-in <a href="https://nodejs.org/api/crypto.html">crypto module</a> that you can use to encrypt and decrypt strings, numbers, buffers, streams, and more. Nest does not provide an additional package on top of this module, to avoid introducing unnecessary abstractions.</p>
<p>As an example, let's use the AES (Advanced Encryption Standard) <code>'aes-256-ctr'</code> algorithm, which uses the CTR encryption mode.</p>
<pre data-lang="typescript"><code>import { createCipheriv, randomBytes, scrypt } from 'node:crypto';
import { promisify } from 'node:util';

const iv = randomBytes(16);
const password = 'Password used to generate key';

// The key length is dependent on the algorithm.
// In this case for aes256, it is 32 bytes.
const key = (await promisify(scrypt)(password, 'salt', 32)) as Buffer;
const cipher = createCipheriv('aes-256-ctr', key, iv);

const textToEncrypt = 'Nest';
const encryptedText = Buffer.concat([
  cipher.update(textToEncrypt),
  cipher.final(),
]);</code></pre>
<p>To decrypt the <code>encryptedText</code> value:</p>
<pre data-lang="typescript"><code>import { createDecipheriv } from 'node:crypto';

const decipher = createDecipheriv('aes-256-ctr', key, iv);
const decryptedText = Buffer.concat([
  decipher.update(encryptedText),
  decipher.final(),
]);</code></pre>
<h2 id="hashing">Hashing</h2>
<p>To hash passwords, use <code>PasswordHasher</code> from <a href="#/security/authentication"><code>@nestjs/authentication</code></a>. It hashes with scrypt from <code>node:crypto</code>, at the parameters OWASP recommends (N=2^17, r=8, p=1: about 128 MiB of memory per hash), on the libuv thread pool, so it doesn't block the event loop and needs no native dependency. scrypt is memory-hard, which makes guessing passwords on GPUs far more expensive than with bcrypt.</p>
<p>When your application imports <code>AuthenticationModule</code>, <code>PasswordHasher</code> is a provider, so inject it where you store and check passwords:</p>
<pre data-lang="typescript"><code>import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class CredentialsService {
  constructor(private readonly passwordHasher: PasswordHasher) {}

  async hashPassword(password: string) {
    return this.passwordHasher.hash(password);
  }

  async checkPassword(password: string, storedHash: string | undefined) {
    return this.passwordHasher.verify(password, storedHash);
  }
}</code></pre>
<ul>
<li><code>hash()</code> returns a self-describing string, such as <code>$scrypt$ln=17,r=8,p=1$&lt;salt&gt;$&lt;hash&gt;</code>: the parameters and a random salt are stored with the hash, so there is nothing else to keep.</li>
<li><code>verify()</code> compares in constant time. Pass <code>undefined</code> for an unknown user: it checks a dummy hash instead, so the response time doesn't reveal which accounts exist.</li>
<li>Passwords are Unicode-normalized (NFKC) before hashing, so the same password typed on different keyboards verifies.</li>
<li><code>hash()</code> refuses an empty password and one over 4 KiB with a <code>RangeError</code>, and <code>verify()</code> answers <code>false</code> for them without hashing. Any other rule, such as a minimum length, is yours to check first.</li>
<li><code>needsRehash()</code> tells you that a stored hash was made with weaker parameters than the current ones. Check it after a successful <code>verify()</code>, and store a new hash while you have the plaintext:</li>
</ul>
<pre data-lang="typescript"><code>if (this.passwordHasher.needsRehash(storedHash)) {
  await this.usersRepository.updatePasswordHash(user.id, await this.passwordHasher.hash(password));
}</code></pre>
<p>The cost comes from the module's <code>password</code> option: set its <code>logN</code> to 18 to double it. It has a ceiling of 1 GiB of memory and 16 times the default work per hash, so with the default <code>r</code> of 8, <code>logN</code> stops at 20; parameters beyond it throw when the hasher is created, and a stored hash made with them never verifies. Outside the module, create one yourself with <code>new PasswordHasher()</code>. In tests, a cheaper instance keeps suites fast, with <code>logN</code> set to 10.</p>
<blockquote>
<p><strong>Hint</strong> If you'd rather use argon2 or bcrypt, the <a href="https://www.npmjs.com/package/argon2">argon2</a> and <a href="https://www.npmjs.com/package/bcrypt">bcrypt</a> packages work with Nest as they are: call their <code>hash()</code> and <code>verify()</code> (argon2) or <code>compare()</code> (bcrypt) functions from your own provider. Both are native modules, and bcrypt reads only the first 72 bytes of a password.</p>
</blockquote>
`
})
