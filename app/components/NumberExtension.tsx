"use client";

import { useEffect, useRef, useState } from "react";
import { numberAudioLicense, numberExtensionGroups, numberListeningChoices, numberListeningRound, type NumberSound } from "../data/number-extension";
import { useAudioPlayer } from "../hooks/useAudioPlayer";

function NumberCard({ sound, zh }: { sound: NumberSound; zh: boolean }) {
  const audio = useAudioPlayer(sound.audio);
  return (
    <li>
      <button type="button" className="number-extension-button" onClick={() => { void audio.toggle(); }}
        aria-label={zh ? `${audio.isPlaying ? "暫停" : "播放"} ${sound.hanji} ${sound.tailo}` : `${audio.isPlaying ? "Pause" : "Play"} ${sound.value} ${sound.tailo}`}>
        {audio.isPlaying ? "⏸" : "▶"} {sound.value} {sound.hanji} <small>{sound.tailo}</small>
      </button>
      <a className="number-extension-source" href={sound.source}
        aria-label={zh ? `${sound.hanji}的教育部詞條` : `MOE entry for ${sound.value}`}>{zh ? "詞條" : "Source"}</a>
      {audio.hasError && <p role="status">{zh ? "音檔暫時無法播放。" : "Audio is unavailable."}</p>}
    </li>
  );
}

function ListeningQuestion({ zh, sound, position, focusHear, onNext, onRetry }: {
  zh: boolean; sound: NumberSound; position: number; focusHear: boolean;
  onNext: () => void; onRetry: () => void;
}) {
  const audio = useAudioPlayer(sound.audio);
  const [heard, setHeard] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [starting, setStarting] = useState(false);
  const pending = useRef(false);
  const hearButton = useRef<HTMLButtonElement>(null);
  const correct = heard && choice === sound.value && !audio.hasError;
  useEffect(() => { if (focusHear) hearButton.current?.focus(); }, [focusHear]);
  return (
    <section className="number-extension-quiz" aria-label={zh ? "聽力小測驗" : "Listening quiz"}>
      <h3 className="number-extension-heading">{zh ? "聽力小測驗" : "Listening quiz"} <small>{position + 1}/3</small></h3>
      <button ref={hearButton} type="button" className={`number-extension-button${correct ? "" : " number-extension-question-play"}`} disabled={starting} onClick={async () => {
        if (pending.current) return;
        if (audio.hasError) { onRetry(); return; }
        pending.current = true;
        setStarting(true);
        try {
          if (await audio.toggle()) setHeard(true);
        } finally {
          pending.current = false;
          setStarting(false);
        }
      }}>
        <span aria-hidden="true">{audio.hasError ? "↻" : audio.isPlaying ? "⏸" : "▶"}</span>
        {audio.hasError ? (zh ? "重新載入音檔" : "Reload audio") : audio.isPlaying ? (zh ? "暫停" : "Pause") : (zh ? "播放題目" : "Play question")}
      </button>
      <p className="number-extension-answer-label">{zh ? "選答案" : "Choose answer"}</p>
      <div role="group" aria-label={zh ? "選答案" : "Choose answer"}>
        {numberListeningChoices.map((value) => (
          <button key={value} type="button" className="number-extension-button number-extension-answer" disabled={!heard || audio.hasError || correct || starting}
            aria-pressed={choice === value} onClick={() => setChoice(value)}>{value}</button>
        ))}
      </div>
      <p className="number-extension-quiz-status" role="status">
        {audio.hasError ? (zh ? "音檔暫時無法播放。" : "Audio is unavailable.")
          : choice === null ? ""
          : correct ? (zh ? `答對了：${sound.hanji} ${sound.tailo}。` : `Correct: ${sound.value}, ${sound.tailo}.`)
          : (zh ? "再聽一次試試。" : "Listen again and retry.")}
      </p>
      {correct && <button type="button" className="number-extension-button number-extension-question-play" onClick={onNext}>
        {position === 2 ? (zh ? "再練一次" : "Practice again") : (zh ? "下一題" : "Next question")}
      </button>}
    </section>
  );
}

function ListenAndChoose({ zh }: { zh: boolean }) {
  const [round, setRound] = useState(() => numberListeningRound());
  const [position, setPosition] = useState(0);
  const [revision, setRevision] = useState(0);
  const sound = round[position];
  return <ListeningQuestion key={revision} zh={zh} sound={sound} position={position} focusHear={revision > 0}
    onRetry={() => setRevision((value) => value + 1)}
    onNext={() => {
      if (position === round.length - 1) {
        setRound(numberListeningRound(sound.value));
        setPosition(0);
      } else {
        setPosition(position + 1);
      }
      setRevision((value) => value + 1);
    }} />;
}

export default function NumberExtension({ zh }: { zh: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="number-extension" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>{zh ? "選做：4–10 加練" : "Optional: practice 4–10"}</summary>
      {open && <>
        <h3 className="number-extension-heading">{zh ? "聽原音" : "Hear each number"}</h3>
        {numberExtensionGroups.map((group) => (
          <section key={group.label} aria-label={group.label}>
            <h4 className="number-extension-group-label">{group.label}</h4>
            <ul>{group.entries.map((sound) => <NumberCard key={sound.value} sound={sound} zh={zh} />)}</ul>
          </section>
        ))}
        <ListenAndChoose zh={zh} />
        <p className="number-extension-attribution">
          {zh ? "選做不計課程進度。" : "Optional practice does not change lesson progress."}{" "}
          {zh ? "原音：教育部《臺灣台語常用詞辭典》，未剪輯。" : "Unedited original recordings from the MOE Taigi Dictionary."}{" "}
          <a href={numberAudioLicense}>CC BY-ND 3.0 TW</a>
        </p>
      </>}
    </details>
  );
}
