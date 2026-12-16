import { useAudioPlayer } from "../hooks/useAudioPlayer";
import type { LessonAudioAttribution } from "../types/lesson";
import type { Locale } from "../types/learning";
import type { LessonUseScenario } from "../types/lesson";

type UseScenarioExerciseProps = {
  scenario: LessonUseScenario;
  locale: Locale;
  selectedChoiceId: string | null;
  chooseResponseLabel: string;
  correctLabel: string;
  tryAgainLabel: string;
  sourceLabel: string;
  onSelect: (choiceId: string) => void;
};

function AnswerAudio({ audio, locale }: { audio: LessonAudioAttribution; locale: Locale }) {
  const { isPlaying, hasError, toggle } = useAudioPlayer(audio.audioUrl);
  const zh = locale === "zh";
  const label = isPlaying ? (zh ? "暫停正答示範" : "Pause model answer") : (zh ? "聽正答示範" : "Hear model answer");

  return (
    <div className="use-answer-audio">
      <button type="button" className="action-button listen-button" onClick={() => void toggle()}>
        <span className={isPlaying ? "sound-mark playing" : "sound-mark"} aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
        <b>{label}</b>
      </button>
      {hasError && <p className="media-error" role="status">{zh ? "音檔暫時無法播放，仍可繼續。" : "Audio is unavailable. You can still continue."}</p>}
      <p className="media-attribution">
        <a href={audio.sourceUrl} target="_blank" rel="noreferrer">{zh ? "原音：教育部臺灣台語常用詞辭典" : "Original audio: MOE Taiwan Taigi Dictionary"}</a>
        {" · "}
        <a href={audio.licenseUrl} target="_blank" rel="noreferrer">{audio.license}</a>
      </p>
    </div>
  );
}

export default function UseScenarioExercise({
  scenario,
  locale,
  selectedChoiceId,
  chooseResponseLabel,
  correctLabel,
  tryAgainLabel,
  sourceLabel,
  onSelect,
}: UseScenarioExerciseProps) {
  const selectedChoice = scenario.choices.find((choice) => choice.id === selectedChoiceId) ?? null;

  return (
    <fieldset className="use-scenario">
      <legend><span>{chooseResponseLabel}</span>{scenario.prompt[locale]}</legend>
      <div className="use-scenario-choices">
        {scenario.choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            className={selectedChoiceId === choice.id ? "selected" : ""}
            aria-pressed={selectedChoiceId === choice.id}
            onClick={() => onSelect(choice.id)}
          >
            <span><b>{choice.hanji}</b><i>{choice.tailo}</i></span>
            <small>{choice.meaning[locale]}</small>
          </button>
        ))}
      </div>
      {selectedChoice && (
        <div className={selectedChoice.isCorrect ? "use-choice-feedback correct" : "use-choice-feedback retry"} role="status">
          <b>{selectedChoice.isCorrect ? correctLabel : tryAgainLabel}</b>
          <p>{selectedChoice.isCorrect ? scenario.explanation[locale] : selectedChoice.feedback[locale]}</p>
          {selectedChoice.isCorrect && !selectedChoice.audioAttribution && <a href={selectedChoice.sourceUrl} target="_blank" rel="noreferrer">{sourceLabel}</a>}
        </div>
      )}
      {selectedChoice?.isCorrect && selectedChoice.audioAttribution && (
        <AnswerAudio key={selectedChoice.id} audio={selectedChoice.audioAttribution} locale={locale} />
      )}
    </fieldset>
  );
}
