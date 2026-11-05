import { useEffect, useState } from 'preact/hooks';

function readSaved(id: string): string {
  try { return localStorage.getItem(`cham-ban:reflection:${id}`) ?? ''; }
  catch { return ''; }
}

export function Reflection({ spotId, prompt }: { spotId: string; prompt?: string }) {
  const [value, setValue] = useState(() => readSaved(spotId));
  const [saved, setSaved] = useState(() => Boolean(readSaved(spotId)));
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    setValue(readSaved(spotId));
    setSaved(Boolean(readSaved(spotId)));
  }, [spotId]);

  const save = () => {
    try {
      if (value.trim()) localStorage.setItem(`cham-ban:reflection:${spotId}`, value.trim());
      else localStorage.removeItem(`cham-ban:reflection:${spotId}`);
      setSaved(Boolean(value.trim()));
      setStorageAvailable(true);
    } catch { setStorageAvailable(false); }
  };
  const clear = () => {
    setValue('');
    setSaved(false);
    try { localStorage.removeItem(`cham-ban:reflection:${spotId}`); }
    catch { setStorageAvailable(false); }
  };

  return <section class="reflection" aria-label="Ghi suy nghĩ của bạn">
    <span class="section-kicker">ĐẾN LƯỢT BẠN</span>
    <h3>Bạn nghĩ sao?</h3>
    <label for={`reflection-${spotId}`}>{prompt ?? 'Chi tiết này khiến bạn muốn tìm hiểu thêm điều gì?'}</label>
    <textarea id={`reflection-${spotId}`} value={value} onInput={event => { setValue(event.currentTarget.value); setSaved(false); }} maxLength={1000} rows={4} placeholder="Viết suy nghĩ của bạn ở đây…" />
    <div class="reflection-actions"><button type="button" onClick={save} disabled={!value.trim()}>Lưu suy nghĩ</button>{value && <button type="button" class="reflection-clear" onClick={clear}>Xóa</button>}</div>
    <p role="status">{!storageAvailable ? 'Trình duyệt không cho lưu; bạn vẫn có thể sao chép nội dung trước khi rời trang.' : saved ? 'Đã lưu trên trình duyệt này. Bạn có thể sửa hoặc xóa.' : 'Chỉ bạn thấy nội dung này trên trình duyệt của mình; không gửi lên máy chủ.'}</p>
  </section>;
}
