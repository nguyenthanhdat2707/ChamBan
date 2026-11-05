type Props = { value: number; onChange: (value: number) => void; compact?: boolean };

export function EraSlider({ value, onChange, compact = false }: Props) {
  return <div class={`era-control ${compact ? 'era-control-compact' : ''}`}>
    <div class="era-control-top"><span>HAI NGỮ CẢNH · MÔ HÌNH MINH HỌA</span><strong>Hiện vật <i>↔</i> Katê 2020</strong></div>
    <div class="era-control-track">
      <span>ẢNH CHỤP 2014</span>
      <input type="range" min="0" max="100" value={value} aria-label="Kéo để đối chiếu mô hình dựa trên ảnh bảo tàng và màu sắc gợi từ ảnh Katê 2020" aria-valuetext={value < 50 ? 'Gần ảnh hiện vật bảo tàng' : 'Gần màu sắc ảnh Katê 2020'} onInput={event => onChange(Number(event.currentTarget.value))} />
      <span>KATÊ 2020</span>
    </div>
    <p>Hai cách minh họa từ hai ảnh khác đối tượng. Màu bên phải gợi từ trang phục biểu diễn Katê 2020; phom 3D chưa được kiểm chứng.</p>
  </div>;
}
