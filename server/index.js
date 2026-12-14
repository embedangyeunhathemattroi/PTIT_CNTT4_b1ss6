import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms').all());
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const owner = url.searchParams.get('owner');
    const sql = 'SELECT bookings.*, rooms.name AS room_name FROM bookings JOIN rooms ON rooms.id = bookings.room_id';
    const rows = owner
      ? db.prepare(`${sql} WHERE owner = ? ORDER BY date DESC, start_time DESC`).all(owner)
      : db.prepare(`${sql} ORDER BY date DESC, start_time DESC`).all();
    return send(response, 200, rows);
  }
  if (request.method === 'PATCH' && /^\/api\/bookings\/\d+\/cancel$/.test(url.pathname)) {
    const id = Number(url.pathname.split('/')[3]);
    const result = db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ? AND owner = 'Nam' AND status = 'active'").run(id);
    return send(response, result.changes ? 200 : 404, result.changes ? {ok: true} : {error: 'Không tìm thấy lịch có thể hủy'});
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    const {roomId, owner, title, date, startTime, endTime} = JSON.parse(raw);
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const clash = db
      .prepare("SELECT id FROM bookings WHERE status = 'active' AND room_id = ? AND date = ? AND start_time < ? AND end_time > ?")
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, owner, title, date, startTime, endTime,
    );
    return send(response, 201, {ok: true});
  }
  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5291, () => console.log('API: http://localhost:5291'));
