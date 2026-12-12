"use client";

import { useState } from "react";
import { numberAudioLicense, numberExtensionGroups, numberListeningChoices, numberListeningModel, type NumberSound } from "../data/number-extension";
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

function ListenAndChoose({ zh }: { zh: boolean }) {
  const audio = useAudioPlayer(numberListeningModel.audio);
  const [heard, setHeard] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <div className="number-extension-quiz">
      <p>{zh ? "聽聽看：桌上的東西數到幾？" : "Listen: how many items have we counted?"}</p>
      <button type="button" className="number-extension-button" onClick={async () => {
        if (await audio.toggle()) setHeard(true);
      }}>{audio.isPlaying ? (zh ? "暫停" : "Pause") : (zh ? "聽數量" : "Hear the number")}</button>
      <div role="group" aria-label={zh ? "選數字" : "Choose a number"}>
        {numberListeningChoices.map((value) => (
          <button key={value} type="button" className="number-extension-button" disabled={!heard}
            aria-pressed={choice === value} onClick={() => setChoice(value)}>{value}</button>
        ))}
      </div>
      <p role="status">
        {audio.hasError ? (zh ? "音檔暫時無法播放。" : "Audio is unavailable.")
          : choice === null ? ""
          : choice === numberListeningModel.value ? (zh ? "答對了：六 la̍k。" : "Correct: six, la̍k.")
          : (zh ? "再聽一次試試。" : "Listen again and retry.")}
      </p>
    </div>
  );
}

export default function NumberExtension({ zh }: { zh: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="number-extension" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>{zh ? "選做：4–10 加練" : "Optional: practice 4–10"}</summary>
      {open && <>
        <p>{zh ? "點一個數字聽原音，再跟著念；不影響原課進度。" : "Hear each number and repeat it. This does not change lesson progress."}</p>
        {numberExtensionGroups.map((group) => (
          <section key={group.label} aria-label={group.label}>
            <h3>{group.label}</h3>
            <ul>{group.entries.map((sound) => <NumberCard key={sound.value} sound={sound} zh={zh} />)}</ul>
          </section>
        ))}
        <ListenAndChoose zh={zh} />
        <p className="number-extension-attribution">
          {zh ? "原音：教育部《臺灣台語常用詞辭典》，未剪輯。" : "Unedited original recordings from the MOE Taigi Dictionary."}{" "}
          <a href={numberAudioLicense}>CC BY-ND 3.0 TW</a>
        </p>
      </>}
    </details>
  );
}
