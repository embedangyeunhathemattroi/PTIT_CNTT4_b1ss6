import {createRoot} from 'react-dom/client';
import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import './styles.css';

const dateText = value => value.split('-').reverse().join('/');
function App() {
  const [page, setPage] = useState('Đặt phòng');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [date, setDate] = useState('2026-12-14');
  const [message, setMessage] = useState('');
  const load = async () => {
    try {
      const [roomResponse, bookingResponse] = await Promise.all([fetch('/api/rooms'), fetch('/api/bookings')]);
      if (!roomResponse.ok || !bookingResponse.ok) throw new Error();
      setRooms(await roomResponse.json());
      setBookings(await bookingResponse.json());
    } catch { setMessage('Không tải được dữ liệu. Hãy thử lại.'); }
  };
  useEffect(() => { load(); }, []);
  const navigate = item => { setPage(item); setMessage(''); load(); };
  const cancel = async id => {
    if (!window.confirm('Bạn có chắc muốn hủy lịch này?')) return;
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      if (!response.ok) throw new Error();
      setMessage('Đã hủy lịch');
      await load();
    } catch { setMessage('Không hủy được lịch. Hãy thử lại.'); }
  };
  return <>
    <header><div className="bar"><strong>Đặt phòng họp</strong><nav aria-label="Điều hướng chính">{['Đặt phòng', 'Phòng họp', 'Lịch của tôi'].map(item => <button className={page === item ? 'active' : ''} key={item} onClick={() => navigate(item)}>{item}</button>)}</nav></div></header>
    <main>
      <h1>{page}</h1>
      {message && <p role="status" className="notice">{message}</p>}
      {page === 'Đặt phòng' && <BookingForm selectedRoomId={selectedRoomId} onBooked={load} />}
      {page === 'Phòng họp' && <>
        <label className="date-filter">Ngày: {dateText(date)} <span aria-hidden="true">▦</span><input aria-label="Ngày xem phòng" type="date" value={date} onClick={event => event.currentTarget.showPicker?.()} onChange={event => setDate(event.target.value)} /></label>
        <p className="date-caption">Đang xem ngày {dateText(date)}</p>
        <section className="cards" aria-label="Danh sách phòng">{rooms.map(room => {
          const occupied = bookings.filter(b => b.room_id === room.id && b.date === date && b.status === 'active').sort((a, b) => a.start_time.localeCompare(b.start_time));
          return <article className="card" key={room.id}><h2>{room.name}</h2><p>Sức chứa: {room.capacity} người</p><p>{occupied.length ? occupied.map(b => `${b.start_time}–${b.end_time} đã đặt`).join(', ') : 'Còn trống cả ngày'}</p><button className="primary" onClick={() => {setSelectedRoomId(room.id); navigate('Đặt phòng');}}>Đặt phòng này</button></article>;
        })}</section>
      </>}
      {page === 'Lịch của tôi' && <section className="cards" aria-label="Lịch của Nam">{bookings.filter(b => b.owner === 'Nam').map(b => <article className="card" key={b.id}><h2>{b.title}</h2><p>{b.room_name}</p><p>{dateText(b.date)} · {b.start_time}–{b.end_time}</p><span className={`badge ${b.status === 'cancelled' ? 'cancelled' : ''}`}>{b.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}</span>{b.status !== 'cancelled' && <button className="outline" onClick={() => cancel(b.id)}>Hủy lịch</button>}</article>)}{!bookings.some(b => b.owner === 'Nam') && <p>Chưa có lịch đặt.</p>}</section>}
    </main>
  </>;
}
createRoot(document.getElementById('root')).render(<App />);
