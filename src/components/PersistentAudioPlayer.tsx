import { useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, RotateCcw, RotateCw, AlertCircle } from 'lucide-react';

interface PersistentAudioPlayerProps {
  audioUrl: string;
  initialTime: number;
  isListeningTabActive: boolean;
  onTimePersist: (seconds: number) => void;
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Trình phát file nghe bền vững:
 * - Không bao giờ tự phát; học sinh chủ động bấm nút "Mở file nghe".
 * - Phần tử <audio> luôn được giữ nguyên trong DOM nên chuyển sang phần Reading không làm mất vị trí đang nghe.
 */
export function PersistentAudioPlayer({
  audioUrl,
  initialTime,
  isListeningTabActive,
  onTimePersist,
}: PersistentAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastSavedRef = useRef<number>(0);
  const restoredRef = useRef<boolean>(false);

  const [isOpened, setIsOpened] = useState(initialTime > 0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setAudioError(null);
      if (!restoredRef.current && initialTime > 0 && initialTime < (audio.duration || Infinity)) {
        audio.currentTime = initialTime;
        setCurrentTime(initialTime);
        restoredRef.current = true;
      }
    };

    const handleTimeUpdate = () => {
      const t = audio.currentTime;
      setCurrentTime(t);
      if (Math.abs(t - lastSavedRef.current) >= 2) {
        lastSavedRef.current = t;
        onTimePersist(t);
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setIsBuffering(false);
      setAudioError(null);
    };

    const handlePause = () => {
      setIsPlaying(false);
      onTimePersist(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      onTimePersist(audio.currentTime);
    };

    const handleWaiting = () => setIsBuffering(true);
    const handleCanPlay = () => setIsBuffering(false);

    const handleError = () => {
      setIsPlaying(false);
      setIsBuffering(false);
      setAudioError('Không tải được file nghe lúc này (có thể do mạng yếu). Em hãy bấm "Thử lại" nhé.');
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
    };
  }, [initialTime, onTimePersist]);

  if (!audioUrl) return null;

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        setAudioError(null);
        await audio.play();
      } catch {
        setAudioError('Trình duyệt chưa cho phép phát âm thanh. Em hãy bấm nút Phát một lần nữa.');
      }
    } else {
      audio.pause();
    }
  };

  const handleSeek = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(duration || nextTime, nextTime));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
    onTimePersist(clamped);
  };

  const handleSkip = (delta: number) => {
    handleSeek(currentTime + delta);
  };

  const handleRetryAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(null);
    audio.load();
  };

  return (
    <div className={isListeningTabActive || isOpened ? 'mb-5' : ''}>
      {/* Always-mounted audio element so switching tabs never loses position */}
      <audio ref={audioRef} src={audioUrl} preload="metadata" className="hidden" />

      {!isOpened ? (
        isListeningTabActive ? (
          <div className="bg-[#FEF9EE] border border-[#E6C57B] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#FDE68A] text-[#92400E] flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-[#2B2118] text-base">Phần nghe (Listening Audio)</p>
                <p className="text-sm text-[#6B5847] mt-0.5 leading-relaxed">
                  File nghe không tự phát. Khi đã sẵn sàng tai nghe hoặc loa, em bấm nút bên cạnh để mở.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpened(true)}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headphones className="w-4 h-4" />
              <span>Mở file nghe</span>
            </button>
          </div>
        ) : null
      ) : (
        <div
          className={`rounded-2xl border transition-colors ${
            isListeningTabActive
              ? 'bg-[#FFFDF9] border-[#E6C57B] p-4 sm:p-5 shadow-xs'
              : 'bg-[#FEF9EE] border-[#E6D5BE] px-4 py-3'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Tạm dừng file nghe' : 'Phát file nghe'}
                className="w-11 h-11 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              {isListeningTabActive && (
                <>
                  <button
                    type="button"
                    onClick={() => handleSkip(-10)}
                    aria-label="Tua lùi 10 giây"
                    title="Lùi 10 giây"
                    className="w-10 h-10 rounded-xl border border-[#E6D5BE] bg-[#FDF8F0] hover:bg-[#F5EBDC] text-[#2B2118] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSkip(10)}
                    aria-label="Tua tới 10 giây"
                    title="Tới 10 giây"
                    className="w-10 h-10 rounded-xl border border-[#E6D5BE] bg-[#FDF8F0] hover:bg-[#F5EBDC] text-[#2B2118] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </>
              )}

              <div className="min-w-0">
                <p className="text-sm font-bold text-[#2B2118] truncate">
                  {isListeningTabActive ? 'File nghe đề thi' : 'File nghe (giữ nguyên vị trí)'}
                </p>
                <p className="text-xs text-[#6B5847]">
                  {isBuffering
                    ? 'Đang tải âm thanh...'
                    : isPlaying
                      ? 'Đang phát · Chuyển phần đọc không bị ngắt'
                      : 'Đang tạm dừng · Bấm Phát để nghe tiếp'}
                </p>
              </div>
            </div>

            <div className="font-mono text-sm font-semibold tabular-nums text-[#2B2118]">
              {formatAudioTime(currentTime)}{' '}
              <span className="text-[#8C7762]">/ {formatAudioTime(duration)}</span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={1}
              value={Math.min(currentTime, duration || 100)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Thanh thời gian file nghe"
              className="w-full h-2.5 accent-[#C85A32] bg-[#EFE3D0] rounded-lg cursor-pointer"
            />
          </div>

          {audioError && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#991B1B] bg-[#FFF4F2] border border-[#E6B2A6] rounded-xl px-3 py-2">
              <span className="inline-flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {audioError}
              </span>
              <button
                type="button"
                onClick={handleRetryAudio}
                className="font-semibold underline hover:text-[#7F1D1D] cursor-pointer"
              >
                Thử lại
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
