import { useState } from 'preact/hooks';
import type { Spot } from './content';

type Draft = { title: string; story: string; relation: string; placeTime: string; displayName: string; contact: string; permission: boolean; otherPeople: boolean };
const empty: Draft = { title: '', story: '', relation: '', placeTime: '', displayName: '', contact: '', permission: false, otherPeople: false };

export function Contribution({ spot }: { spot: Spot }) {
  const [open, setOpen] = useState(false);
  const [review, setReview] = useState(false);
  const [draft, setDraft] = useState<Draft>(empty);
  const [error, setError] = useState('');
  const change = (key: keyof Draft, value: string | boolean) => setDraft(current => ({ ...current, [key]: value }));
  const validate = () => {
    if (!draft.title.trim() || !draft.story.trim() || !draft.relation.trim() || !draft.displayName.trim() || !draft.contact.trim()) {
      setError('Điền tiêu đề, lời kể, quan hệ với câu chuyện, tên hiển thị và liên hệ riêng.');
      return;
    }
    if (!draft.permission) {
      setError('Vui lòng xác nhận quyền chia sẻ trước khi xem lại.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.contact.trim())) {
      setError('Nhập địa chỉ email liên hệ hợp lệ để có thể nhận phản hồi khi tính năng gửi mở.');
      return;
    }
    setError('');
    setReview(true);
  };

  return <section class="contribution" aria-labelledby={`contribute-${spot.id}`}>
    <span class="contribution-kicker">GÓP CHUYỆN / BẢN THỬ</span>
    <h3 id={`contribute-${spot.id}`}>Bạn có ký ức liên quan đến {spot.title.toLowerCase()}?</h3>
    <p>Lời kể cá nhân giúp mở thêm góc nhìn. Bài được gửi sẽ cần duyệt trước khi công khai và không trở thành bằng chứng về chính hiện vật bảo tàng.</p>
    <p class="contribution-status">Chưa mở nhận bài: dự án chưa chốt nơi nhận, người duyệt và kênh sửa/rút. Bạn có thể soạn và xem lại ở đây; nội dung chưa được gửi hoặc lưu.</p>
    <button type="button" onClick={() => setOpen(value => !value)} aria-expanded={open}>{open ? 'Đóng bản soạn' : 'Soạn câu chuyện'}</button>
    {open && <div class="contribution-form">
      {!review ? <>
        <p class="contribution-spot">Điểm gắn với bài: <strong>{spot.title}</strong></p>
        <label>Tiêu đề ngắn<input maxLength={100} value={draft.title} onInput={event => change('title', event.currentTarget.value)} /></label>
        <label>Lời kể<textarea rows={6} maxLength={5000} value={draft.story} onInput={event => change('story', event.currentTarget.value)} /></label>
        <label>Người kể là ai đối với câu chuyện?<input placeholder="Ví dụ: bản thân, người thân..." value={draft.relation} onInput={event => change('relation', event.currentTarget.value)} /></label>
        <label>Địa điểm và thời điểm, nếu nhớ<input placeholder="Có thể ghi: không nhớ rõ" value={draft.placeTime} onInput={event => change('placeTime', event.currentTarget.value)} /></label>
        <label>Tên hiển thị hoặc bút danh<input value={draft.displayName} onInput={event => change('displayName', event.currentTarget.value)} /></label>
        <label>Liên hệ riêng để phản hồi và yêu cầu sửa/rút<input type="email" autoComplete="email" value={draft.contact} onInput={event => change('contact', event.currentTarget.value)} /></label>
        <small>Liên hệ riêng sẽ không xuất hiện trong bài công khai. Bản thử chưa nhận ảnh hoặc âm thanh đính kèm.</small>
        <label class="contribution-check"><input type="checkbox" checked={draft.permission} onChange={event => change('permission', event.currentTarget.checked)} />Tôi có quyền chia sẻ nội dung này và đồng ý để Chạm Bản xem xét, biên tập và chỉ công khai sau khi duyệt.</label>
        <label class="contribution-check"><input type="checkbox" checked={draft.otherPeople} onChange={event => change('otherPeople', event.currentTarget.checked)} />Nếu kể về người khác hoặc dùng ảnh/giọng nói của họ, tôi đã có sự đồng ý phù hợp.</label>
        {error && <p class="contribution-error" role="alert">{error}</p>}
        <button type="button" onClick={validate}>Xem lại lời kể</button>
      </> : <div class="contribution-review">
        <strong>Xem lại trước khi gửi</strong>
        <dl><dt>Điểm</dt><dd>{spot.title}</dd><dt>Tiêu đề</dt><dd>{draft.title}</dd><dt>Lời kể</dt><dd>{draft.story}</dd><dt>Người kể</dt><dd>{draft.relation}</dd><dt>Bối cảnh</dt><dd>{draft.placeTime || 'Không nhớ rõ'}</dd><dt>Tên hiển thị</dt><dd>{draft.displayName}</dd><dt>Liên hệ riêng</dt><dd>{draft.contact}</dd></dl>
        <p>Chức năng gửi đang chờ nơi nhận và quy trình duyệt. Không có bài nào được gửi từ bản thử này.</p>
        <button type="button" onClick={() => setReview(false)}>← Sửa nội dung</button>
      </div>}
    </div>}
  </section>;
}
