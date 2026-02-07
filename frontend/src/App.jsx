import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [materi, setMateri] = useState([]);
  const [judul, setJudul] = useState('');

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/materi');
      setMateri(res.data);
    } catch (err) {
      console.log("Backend belum menyala");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const tambahMateri = async () => {
    if (judul) {
      await axios.post('http://localhost:5000/materi', { judul });
      setJudul('');
      fetchData();
    }
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>LMS Mini - Tugas Afnan</h1>
      <input 
        value={judul} 
        onChange={(e) => setJudul(e.target.value)} 
        placeholder="Tambah materi baru..." 
      />
      <button onClick={tambahMateri}>Simpan</button>
      <ul>
        {materi.map((item, index) => (
          <li key={index}>{item.judul}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;