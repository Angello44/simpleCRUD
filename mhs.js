const API_URL = 'http://localhost:3000/api/mahasiswa'

document.addEventListener('DOMContentLoaded', BacaData)

async function BacaData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const tbody = document.getElementById('tbMHS')
        tbody.innerHTML = '';

        data.forEach(mhs => {
            const row = `
            <tr>
                <td>${mhs.id}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.fakultas}</td>
                <td>
                    <button type="button" class="btn btn-warning btn-sm"
                    onclick='editData(${mhs.id}, ${JSON.stringify(mhs.nama)}, ${JSON.stringify(mhs.nim)}, ${JSON.stringify(mhs.fakultas)})'>
                    Edit</button>

                    <button type="button" class="btn btn-danger btn-sm"
                    onclick="deleteData(${mhs.id})">
                    Hapus</button>
                </td>
            </tr>
            `
            tbody.innerHTML += row;
        });

    } catch (error) {
        console.error('Error :', error)
        alert('Gagal mengambil data mahasiswa')
    }
}

// SUBMIT (CREATE + UPDATE)
document.getElementById('formMahasiswa').addEventListener('submit', async function (e) {
    e.preventDefault();

    const id = document.getElementById('id').value
    const nama = document.getElementById('nama').value
    const nim = document.getElementById('nim').value
    const fakultas = document.getElementById('fakultas').value

    let url = API_URL
    let metode = 'POST'

    if (id) {
        url = `${API_URL}/${id}`
        metode = 'PUT'
    }

    try {
        const response = await fetch(url, {
            method: metode,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nama, nim, fakultas })
        })

        const result = await response.json()
        alert(result.message || 'Data berhasil disimpan')

        document.getElementById('formMahasiswa').reset()
        document.getElementById('id').value = ''
        BacaData()

    } catch (error) {
        console.error('Error :', error)
        alert('Gagal menyimpan data mahasiswa')
    }
})

// EDIT (ISI FORM)
window.editData = function (id, nama, nim, fakultas) {
    document.getElementById('id').value = id
    document.getElementById('nama').value = nama
    document.getElementById('nim').value = nim
    document.getElementById('fakultas').value = fakultas
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

// DELETE
window.deleteData = async function (id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            const result = await response.json()
            alert(result.message || 'Data berhasil dihapus')
            BacaData()
        } catch (error) {
            console.error('Error :', error)
            alert('Gagal menghapus data mahasiswa')
        }
    }
}