const setup = '새 콘솔 프로젝트에서 dotnet add package Quartz --version 4.10.0을 실행하고 Program.cs를 아래 코드로 교체한 뒤 dotnet run으로 실행하세요. '
const examples = {
  '/quartz-4.x/quick-start': ['a-first-console-application', '작업을 한 번 실행하고 종료하기',
    setup + '작업이 완료 신호를 보내면 대기를 끝냅니다. 콘솔에 morning이 한 번 출력되는지 확인하세요.',
    `using Quartz;

var scheduler = await QuartzSchedulerBuilder.Create().BuildScheduler();
try
{
    var job = JobBuilder.Create<GreetingJob>().WithIdentity("morning").Build();
    var trigger = TriggerBuilder.Create().StartNow().Build();
    await scheduler.ScheduleJob(job, trigger);
    await scheduler.Start();
    await GreetingJob.Done.Task.WaitAsync(TimeSpan.FromSeconds(15));
}
finally
{
    await scheduler.Shutdown();
}

public sealed class GreetingJob : IJob
{
    public static readonly TaskCompletionSource Done =
        new(TaskCreationOptions.RunContinuationsAsynchronously);

    public ValueTask Execute(IJobExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        Console.WriteLine(context.JobDetail.Key.Name);
        Done.TrySetResult();
        return ValueTask.CompletedTask;
    }
}`],
  '/quartz-4.x/tutorial/simpletriggers': ['measured-from-completion', '반복 횟수와 총 실행 횟수 비교하기',
    setup + '스케줄러를 시작하지 않고 다음 실행 시각을 계산합니다. 두 번 반복하면 최초 실행을 포함해 09:00:00, 09:00:10, 09:00:20이 출력됩니다.',
    `using Quartz;

var start = new DateTimeOffset(2030, 1, 1, 9, 0, 0, TimeSpan.Zero);
var trigger = TriggerBuilder.Create()
    .StartAt(start)
    .WithSimpleSchedule(s => s.WithInterval(TimeSpan.FromSeconds(10))
        .WithRepeatCount(2))
    .Build();

var cursor = start.AddSeconds(-1);
while (trigger.GetFireTimeAfter(cursor) is DateTimeOffset next)
{
    Console.WriteLine(next.ToString("HH:mm:ss"));
    cursor = next;
}`],
  '/quartz-4.x/tutorial/crontriggers': ['example-cron-expressions', '서울 시간으로 평일 오전 9시 예약하기',
    setup + '금요일 오전 9시 직후를 기준으로 다음 세 번의 실행 시각을 구합니다. 주말을 건너뛰고 월요일부터 표시됩니다.',
    `using Quartz;

var seoul = TimeZoneInfo.FindSystemTimeZoneById("Asia/Seoul");
var cron = CronExpression.Parse("0 0 9 ? * MON-FRI").WithTimeZone(seoul);
var cursor = new DateTimeOffset(2030, 1, 4, 9, 1, 0, TimeSpan.FromHours(9));
for (var i = 0; i < 3; i++)
{
    if (cron.GetNextValidTimeAfter(cursor) is not DateTimeOffset next) break;
    Console.WriteLine(TimeZoneInfo.ConvertTime(next, seoul).ToString("yyyy-MM-dd HH:mm"));
    cursor = next;
}`],
  '/quartz-4.x/cron-expressions': ['format', '초 필드의 0과 별표 비교하기',
    setup + 'UTC 자정부터 두 표현식의 다음 실행을 비교하세요. 첫 번째는 5분 뒤, 두 번째는 1초 뒤에 다시 실행됩니다.',
    `using Quartz;

var start = new DateTimeOffset(2030, 1, 1, 0, 0, 0, TimeSpan.Zero);
foreach (var text in new[] { "0 */5 * ? * *", "* */5 * ? * *" })
{
    var cron = CronExpression.Parse(text).WithTimeZone(TimeZoneInfo.Utc);
    var next = cron.GetNextValidTimeAfter(start);
    Console.WriteLine($"{text} → {next:HH:mm:ss}");
}`]
}

