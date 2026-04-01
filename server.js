const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

//memanggil seluruh fungsi express, mysql, cors, dan body-parser
const app = express();
const port = 3000;

//middleware
//memberikan akses dari frontend & JSON
app.use(cors());
app.use(bodyParser.json());

//koneksi ke database
const db = mysql.createConnection({

    host: 'localhost',
    user: 'root',
    database: 'web_gio',
    password: '',
});

//cek koneksi database
db.connect((error) => {
    if (error) {
        console.error('Koneksi ke database gagal : ' + error.stack);
        return;
    }
    console.log('Terhubung ke database MySQL');
});

// rounting untuk mendapatkan data dari database GET
app.get('/api/mahasiswa', (req, res) => {
    const query = 'SELECT * FROM mahasiswa';

    db.query(query, (error, results) => {
        if (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        res.json(results);
    });
});

// routing membuat data baru ke database CREATE
app.post('/api/mahasiswa', (req,res)=>{
    const { nama, nim, fakultas} = req.body
    const sql = 'INSERT INTO mahasiswa (nama, nim, fakultas) VALUES(?,?,?)'

    db.query(sql, [nama,nim,fakultas],(error,results)=>{
        if(error) return res.status(500).json({error: error.message})
        res.json({message: 'Data berhasil ditambahkan', id:results.insertId})
    })
})

// routing untuk mengubah data di database UPDATE
app.put('/api/mahasiswa/:id', (req, res) => {
    const { id } = req.params
    const { nama, nim, fakultas } = req.body
    const query = 'UPDATE mahasiswa SET nama = ?, nim = ?, fakultas = ? WHERE id = ?'

    db.query(query, [nama, nim, fakultas, id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message })
        res.json({ message: 'Data berhasil diubah', data: results })
    })
})

// routing untuk menghapus data di database DELETE
app.delete('/api/mahasiswa/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM mahasiswa WHERE id = ?';

    db.query(query, [id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.json({ message: 'Data berhasil dihapus', data: results });

    });
});

//menjalankan server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});


