import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FormulirDataDiri = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    namaLengkap: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    agama: '',
    alamat: '',
    rt: '',
    rw: '',
    kelurahan: '',
    kecamatan: '',
    kota: '',
    provinsi: '',
    kodePos: '',
    noHp: '',
    email: '',
    asalSekolah: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Data diri:', formData);
    alert('Data berhasil disimpan! (Demo)');
    // navigate('/formulir/data-ortu');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Formulir Data Diri</h2>
      <p style={{ marginBottom: '30px', color: '#666' }}>Silakan lengkapi data diri Anda</p>
      
      <form onSubmit={handleSubmit}>
        {/* Ini nanti diisi dengan form lengkap */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Nama Lengkap:</label>
          <input
            type="text"
            name="namaLengkap"
            value={formData.namaLengkap}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            required
          />
        </div>
        
        <button type="submit" style={{ padding: '10px 20px', background: '#48865D', color: 'white', border: 'none', borderRadius: '4px' }}>
          Simpan
        </button>
      </form>
    </div>
  );
};

export default FormulirDataDiri;