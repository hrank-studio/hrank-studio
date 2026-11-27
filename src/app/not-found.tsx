import Link from "next/link";

export default function NotFound() {
  return <section className="container not-found"><p className="eyebrow">Không tìm thấy trang</p><h1>Đường dẫn này<br />không còn ở đây.</h1><p>Quay lại trang chủ hoặc khám phá các dịch vụ của HRank.</p><Link className="button button-dark" href="/">Về trang chủ</Link></section>;
}
