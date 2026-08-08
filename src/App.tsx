import { useMemo, useState } from "react";
import {
  BarChart3,
  CalendarRange,
  MessageCircleMore,
  Upload,
  Users,
} from "lucide-react";
import { parseKakaoChat, type ChatMessage } from "./chatParser";
import { serviceContent } from "./content";

type StatusTone = "idle" | "success" | "error";

function dateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function chatDateBounds(messages: ChatMessage[]) {
  if (!messages.length) return null;
  const sorted = [...messages].sort((a, b) => a.sentAt.getTime() - b.sentAt.getTime());
  return {
    start: dateInputValue(sorted[0].sentAt),
    end: dateInputValue(sorted[sorted.length - 1].sentAt),
  };
}

function formatRange(messages: ChatMessage[]) {
  if (!messages.length) return "분석 전";
  const first = messages[0].sentAt;
  const last = messages[messages.length - 1].sentAt;
  return `${first.toLocaleDateString("ko-KR")} ~ ${last.toLocaleDateString("ko-KR")}`;
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [fileName, setFileName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [status, setStatus] = useState("카카오톡에서 내보낸 TXT 파일을 올려보세요.");
  const [statusTone, setStatusTone] = useState<StatusTone>("idle");
  const [isDragging, setIsDragging] = useState(false);

  const filteredMessages = useMemo(() => {
    const from = fromDate ? new Date(`${fromDate}T00:00:00`) : null;
    const to = toDate ? new Date(`${toDate}T23:59:59`) : null;
    return messages.filter((message) => {
      if (from && message.sentAt < from) return false;
      if (to && message.sentAt > to) return false;
      return true;
    });
  }, [fromDate, messages, toDate]);

  const stats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const message of filteredMessages) {
      counts.set(message.sender, (counts.get(message.sender) ?? 0) + 1);
    }
    const people = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    return { people, top: people[0]?.[0] ?? "-" };
  }, [filteredMessages]);

  async function analyzeText(text: string, nextFileName: string) {
    const parsed = parseKakaoChat(text);
    if (!parsed.length) {
      setStatus("대화를 찾지 못했습니다. 카카오톡에서 내보낸 TXT 파일인지 확인해주세요.");
      setStatusTone("error");
      return;
    }
    setMessages(parsed);
    setFileName(nextFileName);
    const bounds = chatDateBounds(parsed);
    if (bounds) {
      setFromDate(bounds.start);
      setToDate(bounds.end);
    }
    setStatus(`${parsed.length.toLocaleString("ko-KR")}개의 대화를 찾았습니다.`);
    setStatusTone("success");
  }

  async function handleFile(file?: File) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".txt")) {
      setStatus("TXT 파일만 올릴 수 있습니다.");
      setStatusTone("error");
      return;
    }
    await analyzeText(await file.text(), file.name);
  }

  const total = filteredMessages.length;
  const maxPersonCount = stats.people[0]?.[1] ?? 1;
  const hasResults = stats.people.length > 0;
  const dateBounds = useMemo(() => chatDateBounds(messages), [messages]);

  const summaryCards = [
    { label: "대화 수", value: total.toLocaleString("ko-KR"), Icon: BarChart3 },
    { label: "참여자", value: `${stats.people.length}명`, Icon: Users },
    { label: "대화왕", value: stats.top, Icon: MessageCircleMore },
    {
      label: "분석 기간",
      value: filteredMessages.length
        ? `${Math.max(1, Math.ceil((filteredMessages[filteredMessages.length - 1].sentAt.getTime() - filteredMessages[0].sentAt.getTime()) / 86_400_000) + 1)}일`
        : "-",
      Icon: CalendarRange,
    },
  ];

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-10 sm:px-6 sm:py-16">
      {/* 소개 영역 · A 프리셋 어두운 헤더 */}
      <section className="overflow-hidden rounded-[32px] bg-slate-950 px-6 py-9 text-white shadow-2xl sm:px-10 sm:py-12">
        <p className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.15em] text-violet-300">
          <MessageCircleMore size={17} aria-hidden="true" />
          {serviceContent.serviceName} · {serviceContent.eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-[-0.045em] sm:text-6xl">
          {serviceContent.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-slate-300 sm:text-lg">
          {serviceContent.description}
        </p>
      </section>

      {/* 입력 · 대표 버튼 */}
      <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-violet-700">
            <Upload className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-black text-violet-700">입력</p>
            <h2 className="text-xl font-black text-ink">카카오톡 TXT와 기간</h2>
          </div>
        </div>

        <label
          className={`mt-5 flex min-h-52 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition sm:min-h-60 sm:p-10 lg:min-h-72 ${
            isDragging
              ? "border-violet-500 bg-violet-50"
              : "border-slate-300 bg-white hover:border-violet-400 hover:bg-violet-50/40"
          }`}
          htmlFor="chat-file"
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            void handleFile(event.dataTransfer.files?.[0]);
          }}
        >
          <MessageCircleMore
            className="h-14 w-14 text-violet-600 sm:h-16 sm:w-16"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="mt-4 text-base font-bold text-slate-800 sm:text-lg">
            {fileName
              ? `선택됨 · ${fileName}`
              : "대화 파일을 여기에 끌어다 놓거나 클릭해서 선택하세요"}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            PC 카카오톡 대화방에서 <strong className="font-bold text-slate-700">Ctrl+S</strong>
            로 저장한 .txt 파일
          </p>
          <span className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-black text-white">
            <Upload className="h-4 w-4" aria-hidden="true" />
            {serviceContent.primaryButton}
          </span>
        </label>

        <input
          id="chat-file"
          className="sr-only"
          type="file"
          accept=".txt,text/plain"
          onChange={(event) => void handleFile(event.target.files?.[0])}
        />

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {dateBounds ? (
            <>
              <label className="text-sm font-bold text-slate-700">
                시작일
                <input
                  className="field mt-2"
                  type="date"
                  value={fromDate}
                  min={dateBounds.start}
                  max={dateBounds.end}
                  onChange={(event) => setFromDate(event.target.value)}
                />
              </label>
              <label className="text-sm font-bold text-slate-700">
                종료일
                <input
                  className="field mt-2"
                  type="date"
                  value={toDate}
                  min={dateBounds.start}
                  max={dateBounds.end}
                  onChange={(event) => setToDate(event.target.value)}
                />
              </label>
            </>
          ) : (
            <p className="sm:col-span-2 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-500">
              TXT 파일을 올리면 대화의{" "}
              <strong className="font-bold text-slate-700">실제 시작일·종료일</strong>이
              자동으로 설정됩니다.
            </p>
          )}
        </div>

        <p
          className={`mt-4 min-h-12 rounded-xl px-4 py-3 text-sm font-bold leading-6 ${
            statusTone === "error"
              ? "bg-red-50 text-red-700"
              : statusTone === "success"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-600"
          }`}
          role="status"
        >
          {status}
        </p>
      </section>

      {/* 결과 영역 */}
      <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-card" aria-live="polite">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-black text-violet-700">결과</p>
            <h2 className="mt-1 text-xl font-black text-ink">사람별 대화 횟수·비율</h2>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              {hasResults
                ? `선택 기간 · ${formatRange(filteredMessages)}`
                : "파일을 올리면 요약 숫자와 막대그래프가 여기에 표시됩니다."}
            </p>
          </div>
          {fileName && (
            <p className="text-xs font-bold text-slate-400">선택 파일 · {fileName}</p>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {summaryCards.map(({ label, value, Icon }) => (
            <div key={label} className="rounded-2xl bg-slate-50 p-4">
              <Icon className="h-5 w-5 text-violet-600" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold text-slate-500">{label}</p>
              <p className="mt-1 truncate text-lg font-black text-slate-950">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4">
          {hasResults ? (
            stats.people.map(([person, count], index) => (
              <div key={person}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <p className="truncate font-black text-slate-800">
                    {index + 1}. {person}
                  </p>
                  <p className="shrink-0 font-bold text-slate-500">
                    {count.toLocaleString("ko-KR")}회 · {Math.round((count / total) * 100)}%
                  </p>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-violet-600"
                    style={{ width: `${(count / maxPersonCount) * 100}%` }}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center">
              <BarChart3 className="mx-auto h-8 w-8 text-slate-300" aria-hidden="true" />
              <p className="mt-3 font-semibold text-slate-500">
                TXT 파일을 올리면 사람별 막대가 나타납니다.
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-400">
                수업용 가명 파일은 public/sample-kakao-chat.txt 에 있습니다.
              </p>
            </div>
          )}
        </div>

        {messages.length > 0 && filteredMessages.length === 0 && (
          <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800">
            선택한 기간에 대화가 없습니다. 시작일·종료일을 다시 골라주세요.
          </p>
        )}
      </section>

      <footer className="mt-7 text-center text-xs font-semibold leading-6 text-slate-500">
        대화 원문은 브라우저 안에서만 분석합니다. 타인에게 공개되거나 서버에 저장되지 않습니다.
      </footer>
    </main>
  );
}
