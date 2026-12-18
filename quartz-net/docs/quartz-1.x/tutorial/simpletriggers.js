// Quartz.NET documentation · Apache-2.0 · 한국어 번역 및 HTML 변환본
registerDocument("/quartz-1.x/tutorial/simpletriggers", {
  ko: `<p><code>SimpleTrigger</code>은 일정한 요구사항을 충족해야 합니다. 작업이 한 번에 특정한 순간에 실행해야 하는 경우, 또는 특정한 간격으로 반복하여 특정한 순간에 특정한 순간을 따라야 합니다. 또는 일반 영어, 당신이 트리거를 원하면 정확히 11 : 23 : 54 1 월 13, 2005에서 오전, 그리고 그 다음 5 번 더 불, 10 초.</p>
<p>이 설명으로 <code>SimpleTrigger</code>의 속성이 포함된다는 것을 발견 할 수 없습니다. 시작 시간 및 최종 시간, 반복 카운트 및 반복 간격. 이 모든 속성은 정확히 당신이 기대하는 것, 단 몇 가지 특별한 노트와 함께 최종 시간 속성.</p>
<p>반복 조사는 0, 긍정적인 정수, 또는 일정한 가치 <code>SimpleTrigger</code>.<code>RepeatIndefinitely</code>일 수 있습니다. 반복 간격 속성은 <code>TimeSpan</code>.Zero, 또는 긍정적인 <code>TimeSpan</code> 값이어야 합니다. 0의 반복 간격이 'repeat count'를 유발할 수 있는 트리거의 실행를 유발할 수 있습니다.</p>
<p><code>DateTime</code> 클래스에 이미 익숙하지 않은 경우, 당신은 당신이 만들려고하는 startTimeUtc (또는 endTimeUtc)에 따라 트리거 Fire-times를 컴퓨팅에 도움이 될 수 있습니다. <code>TriggerUtils</code> 클래스는이 존경에 도움이.</p>
<p><code>EndTimeUtc</code> 속성 (이 지정되면) 반복적인 수 속성을 무시합니다. 이 트리거를 만들려면, 당신은 시간이 지남에 따라 주어진 순간까지 10 초마다 불 같은 트리거를 만들 것을 권장합니다 - 오히려 시작 시간과 끝 시간 사이에 반복 할 때의 수를 계산하는 것보다, 당신은 단순히 최종 시간을 지정할 수 있으며 <code>RepeatIndefinitely</code>의 반복 카운트를 사용할 수 있습니다 (당신은 트리거가 실제로 실행보다 더 많은 것을 확실하게 몇 거대한 수의 반복 수를 지정할 수 있습니다).</p>
<p><code>SimpleTrigger</code>에는 몇 가지 다른 생성자가 있지만, 우리는이 것을 검사하고, 따르는 몇 가지 예에서 사용합니다.</p>
<p><strong>SimpleTrigger의 Constructors 중 하나</strong></p>
<pre data-lang="csharp"><code>    public SimpleTrigger(
        string name,
        string group,
        DateTime startTimeUtc,
        NullableDateTime endTime endTimeUtc,
        int repeatCount,
        TimeSpan repeatInterval)</code></pre>
<p><code>SimpleTrigger</code> 예제 1 - 한 번 실행을 불이 켜져, 10 초에서 지금</p>
<pre data-lang="csharp"><code>    SimpleTrigger trigger = new SimpleTrigger(
        "myTrigger",
        null,
        DateTime.UtcNow.AddSeconds(10),
        null,
        0,
        TimeSpan.Zero);</code></pre>
<p><code>SimpleTrigger</code> 예제 2 - 즉시 실행을 뿜는 트리거를 만들고, 60 초마다 반복합니다.</p>
<pre data-lang="csharp"><code>   SimpleTrigger trigger2 = new SimpleTrigger(
        "myTrigger",
        null,
        DateTime.UtcNow,
        null,
        SimpleTrigger.RepeatIndefinitely,
        TimeSpan.FromSeconds(60));</code></pre>
<p><code>SimpleTrigger</code> 예제 3 - 즉시 실행을 갖는 트리거를 만들고, 이제부터 40 초까지 각 10 초를 반복합니다.</p>
<pre data-lang="csharp"><code>TimeSpan.FromSeconds(60));
     SimpleTrigger trigger = new SimpleTrigger(
         "myTrigger",
         "myGroup",
         DateTime.UtcNow,
         DateTime.UtcNow.AddSeconds(40),
         SimpleTrigger.RepeatIndefinitely,
         TimeSpan.FromSeconds(10));</code></pre>
<p><code>SimpleTrigger</code> 예제 4 - 정확히 10 : 30 오전에서 년 2002 년 3 월 17 일에 실행을 밝히는 트리거를 만들고 5 번 반복 (총 6 명 실행) - 각 실행 사이에 30 초 지연</p>
<pre data-lang="csharp"><code>     DateTime startTime = new DateTime(2002, 3, 17, 10, 30, 0).ToUniversalTime();

     SimpleTrigger trigger = new SimpleTrigger(
          "myTrigger",
          null,
          startTime,
          null,
          5,
          TimeSpan.FromSeconds(30));</code></pre>
<p><code>SimpleTrigger</code>에서 사용할 수 있는 다른 생성자 (및 속성 세터)를 찾고있는 몇 시간을 보내십시오. 당신이 성취 할 수 있는 것을 가장 편리한 것을 사용할 수 있습니다.</p>
<h3 id="simpletrigger-misfire-instructions"><code>SimpleTrigger</code>의 실행 누락 처리 지침</h3>
<p><code>SimpleTrigger</code>은 Quartz를 알 수 있는 몇 가지 지침을 가지고 있는데, 이는 불이 발생했을 때 해야 합니다. (Misfire 상황은 이 튜토리얼의 Triggers 섹션에 소개되었습니다). 이 지침은 <code>MisfirePolicy</code>.<code>SimpleTrigger</code>의 상수로 정의됩니다 (API 문서를 포함하여 행동을 설명합니다). 이 지침은 다음과 같습니다 :</p>
<p><code>SimpleTrigger</code>의 Misfire Instruction Constants</p>
<ul>
<li>MisfirePolicy.SimpleTrigger.FireNow</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithExistingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithRemainingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithRemainingCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithExistingCount</li>
</ul>
<p>모든 트리거가 사용 가능한 <code>MisfirePolicy</code>.<code>SmartPolicy</code> 명령어를 가지고 있는 이전 레슨에서 리콜해야 하며, 이 명령은 모든 트리거 유형에 대한 기본입니다.</p>
<p>'스마트 정책' 명령이 사용되는 경우 <code>SimpleTrigger</code> 동적으로 주어진 <code>SimpleTrigger</code> 인스턴스의 구성 및 상태에 따라 다양한 MISFIRE 지침을 선택합니다. <code>SimpleTrigger</code>.<code>UpdateAfterMisfire</code>() 메소드의 문서는 이 동적 동작의 정확한 세부 사항을 설명합니다.</p>
`,
  en: `<p>SimpleTrigger should meet your scheduling needs if you need to have a job execute exactly once at a specific moment in time,
or at a specific moment in time followed by repeats at a specific interval. Or plainer English, if you want the trigger to
fire at exactly 11:23:54 AM on January 13, 2005, and then fire five more times, every ten seconds.</p>
<p>With this description, you may not find it surprising to find that the properties of a SimpleTrigger include: a start-time,
and end-time, a repeat count, and a repeat interval. All of these properties are exactly what you'd expect them to be, with
only a couple special notes related to the end-time property.</p>
<p>The repeat count can be zero, a positive integer, or the constant value SimpleTrigger.RepeatIndefinitely.
The repeat interval property must be TimeSpan.Zero, or a positive TimeSpan value.
Note that a repeat interval of zero will cause 'repeat count' firings of the trigger to happen concurrently
(or as close to concurrently as the scheduler can manage).</p>
<p>If you're not already familiar with the DateTime class, you may find it helpful for computing your trigger fire-times,
depending on the startTimeUtc (or endTimeUtc) that you're trying to create. The TriggerUtils class is also helpful in this respect.</p>
<p>The EndTimeUtc property (if it is specified) over-rides the repeat count property. This can be useful if you wish to create a trigger
such as one that fires every 10 seconds until a given moment in time - rather than having to compute the number of times it would
repeat between the start-time and the end-time, you can simply specify the end-time and then use a repeat count of RepeatIndefinitely
(you could even specify a repeat count of some huge number that is sure to be more than the number of times the trigger will actually
fire before the end-time arrives).</p>
<p>SimpleTrigger has a few different constructors, but we'll examine this one, and use it in the few examples that follow:</p>
<p><strong>One of SimpleTrigger's Constructors</strong></p>
<pre data-lang="csharp"><code>    public SimpleTrigger(
        string name,
        string group,
        DateTime startTimeUtc,
        NullableDateTime endTime endTimeUtc,
        int repeatCount,
        TimeSpan repeatInterval)</code></pre>
<p><strong>SimpleTrigger Example 1 - Create a trigger that fires exactly once, ten seconds from now</strong></p>
<pre data-lang="csharp"><code>    SimpleTrigger trigger = new SimpleTrigger(
        "myTrigger",
        null,
        DateTime.UtcNow.AddSeconds(10),
        null,
        0,
        TimeSpan.Zero);</code></pre>
<p><strong>SimpleTrigger Example 2 - Create a trigger that fires immediately, then repeats every 60 seconds, forever</strong></p>
<pre data-lang="csharp"><code>   SimpleTrigger trigger2 = new SimpleTrigger(
        "myTrigger",
        null,
        DateTime.UtcNow,
        null,
        SimpleTrigger.RepeatIndefinitely,
        TimeSpan.FromSeconds(60));</code></pre>
<p><strong>SimpleTrigger Example 3 - Create a trigger that fires immediately, then repeats every 10 seconds until 40 seconds from now</strong></p>
<pre data-lang="csharp"><code>TimeSpan.FromSeconds(60));
     SimpleTrigger trigger = new SimpleTrigger(
         "myTrigger",
         "myGroup",
         DateTime.UtcNow,
         DateTime.UtcNow.AddSeconds(40),
         SimpleTrigger.RepeatIndefinitely,
         TimeSpan.FromSeconds(10));</code></pre>
<p><strong>SimpleTrigger Example 4 - Create a trigger that fires on March 17 of the year 2002 at precisely 10:30 am, and repeats 5 times
(for a total of 6 firings) - with a 30 second delay between each firing</strong></p>
<pre data-lang="csharp"><code>     DateTime startTime = new DateTime(2002, 3, 17, 10, 30, 0).ToUniversalTime();

     SimpleTrigger trigger = new SimpleTrigger(
          "myTrigger",
          null,
          startTime,
          null,
          5,
          TimeSpan.FromSeconds(30));</code></pre>
<p>Spend some time looking at the other constructors (and property setters) available on SimpleTrigger, so that you can use the
one most convenient to what you want to accomplish.</p>
<h3 id="simpletrigger-misfire-instructions">SimpleTrigger Misfire Instructions</h3>
<p>SimpleTrigger has several instructions that can be used to inform Quartz what it should do when a misfire occurs.
(Misfire situations were introduced in the More About Triggers section of this tutorial).
These instructions are defined as constants on MisfirePolicy.SimpleTrigger (including API documentation describing their behavior).
The instructions include:</p>
<p><strong>Misfire Instruction Constants of SimpleTrigger</strong></p>
<ul>
<li>MisfirePolicy.SimpleTrigger.FireNow</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithExistingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNowWithRemainingRepeatCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithRemainingCount</li>
<li>MisfirePolicy.SimpleTrigger.RescheduleNextWithExistingCount</li>
</ul>
<p>You should recall from the earlier lessons that all triggers have the MisfirePolicy.SmartPolicy instruction available for use,
and this instruction is also the default for all trigger types.</p>
<p>If the 'smart policy' instruction is used, SimpleTrigger dynamically chooses between its various MISFIRE instructions, based on the configuration
and state of the given SimpleTrigger instance. The documentation for the SimpleTrigger.UpdateAfterMisfire() method explains the exact details of
this dynamic behavior.</p>
`
})
