import { useEffect, useRef, useState } from 'preact/hooks';

function vietnameseVoice(): SpeechSynthesisVoice | null {
  if (!('speechSynthesis' in window)) return null;
  return window.speechSynthesis.getVoices().find(voice => voice.lang.toLowerCase().startsWith('vi')) ?? null;
}

/** Browser speech, only with a Vietnamese voice; otherwise the transcript is the reading path. */
export function useSpeech() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(() => (supported ? vietnameseVoice() : null));
  const [speaking, setSpeaking] = useState(false);
  const token = useRef(0);

  useEffect(() => {
    if (!supported) return;
    const update = () => setVoice(vietnameseVoice());
    update();
    window.speechSynthesis.addEventListener('voiceschanged', update);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', update);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stop = () => {
    token.current += 1;
    if (supported) window.speechSynthesis.cancel();
    setSpeaking(false);
  };
  const speak = (text: string) => {
    if (!supported || !voice) return;
    stop();
    const mine = token.current;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = .95;
    utterance.onstart = () => { if (token.current === mine) setSpeaking(true); };
    utterance.onend = () => { if (token.current === mine) setSpeaking(false); };
    utterance.onerror = () => { if (token.current === mine) setSpeaking(false); };
    window.speechSynthesis.speak(utterance);
  };
  return { supported, available: supported && !!voice, speaking, speak, stop };
}

function GuideAvatar({ speaking }: { speaking: boolean }) {
  // Deliberately abstract: an illustrated "journey keeper", not a portrait of any real or Cham person.
  return <svg class={`tl-avatar ${speaking ? 'is-speaking' : ''}`} viewBox="0 0 120 120" role="img" aria-label="Người giữ sổ hành trình, nhân vật minh họa">
    <circle cx="60" cy="60" r="58" fill="#123a31" />
    <path d="M22 112c6-24 20-34 38-34s32 10 38 34" fill="#e3b783" />
    <path d="M44 84l16 14 16-14" fill="none" stroke="#a8583b" stroke-width="5" stroke-linecap="round" />
    <circle cx="60" cy="52" r="24" fill="#f5ead2" />
    <path d="M34 46c4-16 14-22 26-22s22 6 26 22c-9-6-17-8-26-8s-17 2-26 8z" fill="#a8583b" />
    <circle cx="51" cy="53" r="2.6" fill="#123a31" />
    <circle cx="69" cy="53" r="2.6" fill="#123a31" />
    <ellipse class="tl-avatar-mouth" cx="60" cy="64" rx="5.5" ry="2.2" fill="#123a31" />
    <rect x="76" y="80" width="18" height="22" rx="2" fill="#fff5dc" stroke="#123a31" stroke-width="2" transform="rotate(-10 85 91)" />
  </svg>;
}

type Props = { script: string; speech: ReturnType<typeof useSpeech>; autoRead: boolean; onAutoRead: (value: boolean) => void; onInteract: () => void };

export function GuideNarrator({ script, speech, autoRead, onAutoRead, onInteract }: Props) {
  const [transcript, setTranscript] = useState(true);
  return <section class="tl-guide" aria-label="Người dẫn đường">
    <GuideAvatar speaking={speech.speaking} />
    <div class="tl-guide-body">
      <div class="tl-guide-head"><strong>Người giữ sổ</strong><small>Nhân vật minh họa · giọng đọc máy</small></div>
      <div class="tl-guide-actions">
        <button type="button" disabled={!speech.available} onClick={() => { onInteract(); speech.speaking ? speech.stop() : speech.speak(script); }}>
          {speech.speaking ? 'Ⅱ Dừng' : '▶ Nghe người dẫn'}
        </button>
        <label class="tl-check"><input type="checkbox" checked={autoRead} disabled={!speech.available} onChange={event => onAutoRead(event.currentTarget.checked)} /> Tự đọc khi đi tiếp</label>
        <button type="button" class="tl-link" aria-expanded={transcript} onClick={() => setTranscript(value => !value)}>{transcript ? 'Ẩn bản chữ' : 'Bản chữ'}</button>
      </div>
      {!speech.available && <small class="tl-note">{speech.supported ? 'Máy bạn chưa có giọng đọc tiếng Việt trong trình duyệt; bạn vẫn đọc được toàn bộ bản chữ.' : 'Trình duyệt không hỗ trợ giọng đọc; bạn vẫn đọc được toàn bộ bản chữ.'}</small>}
      {transcript && <p class="tl-transcript" lang="vi">{script}</p>}
    </div>
  </section>;
}
