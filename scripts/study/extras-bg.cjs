// Extra depth for Stage 2.5 · Background Jobs · topics 8-15
module.exports = {
'failed-jobs-dead-letter-handling-alerts': {
  deep:[
    ['Transient vs permanent', `Network/503 par retry; galat data par **UnrecoverableError**. Asli me bad-data job attempts 5 hone par bhi **ek hi baar** chali aur seedha final fail. always-fails ke 3 failed events, teesre par final.`],
    ['DLQ aur alert', `Final fail par alag queue me job (name, data, reason, attempts), metric counter, Sentry. Alert "5 min me 10 se zyada final fail" ya "waiting 10 min tak badhta". **job.retry()** se replay (pehle karan theek, dheere-dheere).`]],
  compare:{title:'Fail ka sulook', head:['Prakaar','Kya karo'], rows:[
    ['Transient','Retry + backoff'],
    ['Permanent','UnrecoverableError, DLQ'],
    ['Final fail','Metric, Sentry, alert'],
    ['Replay','Karan theek, phir retry']]},
  before:[['job-options-attempts-backoff-delay-priority-removeoncomplete','Options.'],['error-tracking-sentry-sdk-source-maps-releases-breadcrumbs','Sentry.']],
  after:[['flows-job-dependencies','Flows.']] },

'flows-job-dependencies': {
  deep:[
    ['Child fail ke teen raaste', `Asli test: **default** parent waiting-children me atka; **ignoreDependencyOnFailure** par parent completed; **failParentOnFailure** par parent failed ("child ... failed"). Default me chup-chaap atakne se bachne ko waiting-children ki umr par alert.`],
    ['Fan-in', `Do bachche parallel chale, phir parent ne getChildrenValues se ["fetch-a-done","fetch-b-done"] liye. Bachche chhota natija lautayen. Chain (job se job add) atomic nahi; flow me dependency Redis me darz.`]],
  compare:{title:'Child fail', head:['Option','Parent'], rows:[
    ['Default','waiting-children me atka'],
    ['ignoreDependencyOnFailure','Completed'],
    ['failParentOnFailure','Failed']]},
  before:[['failed-jobs-dead-letter-handling-alerts','Fail.'],['scheduled-repeatable-jobs-cron-style','Scheduler.']],
  after:[['monitoring-bull-board','Bull Board.']] },

'monitoring-bull-board': {
  deep:[
    ['Auth zaroori', `Bull Board me khud login nahi. Router ke aage requireAdmin: asli me **bina token 401 (page aur api), token ke saath 200**. Job data me secret nahi, support ko read-only.`],
    ['Dashboard vs alarm', `Board dekhne/retry ke liye; alarm ke liye getJobCounts ko Prometheus gauge me daalo aur waiting/failed/avadhi par alert. Adapter import bina .js ke.`]],
  compare:{title:'Nigrani', head:['Cheez','Kaam'], rows:[
    ['Bull Board','Dekhna, retry'],
    ['Metrics gauge','Trend'],
    ['Alert','Jagana'],
    ['Health check','Worker zinda?']]},
  before:[['application-metrics-prometheus-counters-gauges-histograms','Metrics.'],['dashboards-with-grafana','Grafana.']],
  after:[['graceful-shutdown-of-workers','Shutdown.']] },

'graceful-shutdown-of-workers': {
  deep:[
    ['Asli output', `SIGTERM par: ready -> job start -> got SIGTERM -> **job done** -> clean exit, **exit code 0**. worker.close() ~1.2 s me laut aaya, job poori; close ke baad add job waiting me rahi.`],
    ['Grace aur PID 1', `Job < SIGTERM se SIGKILL ka samay (Docker 10 s, K8s 30 s; verify). Container me exec form CMD ya init, nahi to signal Node tak nahi pahunchta. SIGKILL ke liye idempotency bhi.`]],
  compare:{title:'Band hone ke raaste', head:['Raasta','Job ka haal'], rows:[
    ['SIGTERM + close()','Poori'],
    ['close(true)','Stalled -> dobara'],
    ['SIGKILL/crash','Stalled -> dobara']]},
  before:[['process-object','Signals.'],['health-checks-readiness-liveness-endpoints','Readiness.']],
  after:[['build-email-on-signup-queue-retries-bull-board','Email project.']] },

'build-email-on-signup-queue-retries-bull-board': {
  deep:[
    ['Asli natije', `Signup **202 (86 ms)**; asha **attempt 1**, flaky-ravi **attempt 3**; double signup par **mail ek**; counts completed 2, failed 0; board page 200 aur bina token 401 (nakli mail provider).`],
    ['Jaanch ki list', `Provider band par bhi signup safal; retry se mail; double click = ek mail; worker kill par job dobara; SIGTERM par poori job; final fail dashboard/DLQ me; board bina login band.`]],
  compare:{title:'Hissa', head:['Hissa','Kaam'], rows:[
    ['API','User + add + 202'],
    ['Worker','Idempotent mail + retry'],
    ['Board','Dikhna, auth ke peeche']]},
  before:[['email-nodemailer-resend-sendgrid','Email.'],['graceful-shutdown-of-workers','Shutdown.']],
  after:[['build-image-resize-job-pipeline-after-upload','Image pipeline.']] },

'build-image-resize-job-pipeline-after-upload': {
  deep:[
    ['sharp ke asli nateeje', `3000x2000 par **thumb 200x133**, **medium 800x533**, 5000 maangne par **withoutEnlargement** se 3000x2000. Progress 33/67/100. Bad file: **"Input file contains unsupported image format"**. Test image ek rang ki thi, webp ke byte asli photo ka andaza nahi.`],
    ['Idempotent aur surakshit', `Output path photoId se tay (overwrite), temp me likho phir rename, original na badlo, DB update conditional. Bad file par UnrecoverableError, DB failed, upload par hi type/size jaancho.`]],
  compare:{title:'Resize ke tareeke', head:['Tareeka','Kab'], rows:[
    ['Request me','Bahut chhota, dheema upload'],
    ['Queue job','Aam raasta'],
    ['Flow bachche','Bade video/image']]},
  before:[['file-uploads-multer','Multer.'],['file-storage-s3-cloudinary-presigned-urls','Presigned URL.']],
  after:[['interview-design-reliable-background-job-system','Interview.']] },

'interview-design-reliable-background-job-system': {
  deep:[
    ['Chhe sthambh', `Durability (Redis persistence, noeviction, outbox), retry (attempts+backoff, stalled), idempotency (jobId + UNIQUE + provider key), visibility (DLQ, alert, board), backpressure (concurrency, limiter, alag queue), shutdown (SIGTERM, job < grace).`],
    ['Outbox', `DB transaction me intent row likho, alag poller queue me daale (jobId = row id). Isse "DB me likha par job add nahi hui" wala tootna nahi. Ye design pattern hai, maine chalaya nahi.`]],
  compare:{title:'Sthambh', head:['Sthambh','Upay'], rows:[
    ['Durability','Persistence, outbox'],
    ['Retry','attempts, backoff'],
    ['Idempotency','jobId, UNIQUE, key'],
    ['Visibility','DLQ, alert, board']]},
  before:[['idempotent-jobs-duplicate-handling','Idempotency.'],['monitoring-bull-board','Monitoring.']],
  after:[['interview-worker-crashes-midway','Crash interview.']] },

'interview-worker-crashes-midway': {
  deep:[
    ['Asli kill -9 test', `Worker 1 @1.6s kill; **stalled @3.6s**; worker 2 ne wahi job uthayi, **attemptsMade 0**, **stalledCounter 1**, job completed (failed 0). Stalled attempt nahi ginta.`],
    ['Poison job aur event loop', `**maxStalledCount 0** par stall hui job failed: "job stalled more than allowable limit". Event loop atke to lock renew nahi hota aur job do jagah chal sakti; lamba sync kaam todo, idempotent rakho.`]],
  compare:{title:'Crash vs graceful', head:['Sthiti','Job'], rows:[
    ['SIGTERM + close','Poori hoti'],
    ['kill -9 / OOM','Stalled -> dobara'],
    ['Bahut baar stall','Failed (poison)']]},
  before:[['interview-design-reliable-background-job-system','Design interview.'],['graceful-shutdown-of-workers','Graceful.']],
  after:[['upload-approaches-multipart-through-server-vs-direct-to-storage','Agla chapter.']] },
};
