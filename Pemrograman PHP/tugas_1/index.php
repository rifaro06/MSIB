
<?php
$nama = "";
$email = "";
$nilai = "";
$status = "";
$pesan = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama = trim($_POST["nama"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $nilai = $_POST["nilai"] ?? "";

    if ($nama == "" || $email == "" || $nilai === "") {
        $pesan = "Semua data wajib diisi.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $pesan = "Format email tidak valid.";
    } elseif (!is_numeric($nilai) || $nilai < 0 || $nilai > 100) {
        $pesan = "Nilai harus berupa angka 0 sampai 100.";
    } else {
        if ($nilai > 70) {
            $status = "Lulus";
        } elseif ($nilai < 70) {
            $status = "Remedial";
        } else {
            $status = "Nilai tepat 70";
        }
    }
}

function aman($data) {
    return htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8');
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Penilaian Ujian | PHP</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        body {
            min-height: 100vh;
            background: #f1f5f9;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 25px;
        }

        .container {
            width: 100%;
            max-width: 480px;
            background: white;
            padding: 35px;
            border-radius: 18px;
            box-shadow: 0 10px 35px rgba(0, 0, 0, 0.07);
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
        }

        .header .icon {
            width: 55px;
            height: 55px;
            background: #dbeafe;
            color: #2563eb;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 15px;
            border-radius: 15px;
            font-size: 25px;
        }

        h1 {
            font-size: 25px;
            color: #1e293b;
            margin-bottom: 8px;
        }

        .subtitle {
            color: #64748b;
            font-size: 14px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            color: #334155;
            font-size: 14px;
            font-weight: bold;
        }

        input {
            width: 100%;
            padding: 13px 14px;
            border: 1px solid #cbd5e1;
            border-radius: 9px;
            outline: none;
            margin-bottom: 20px;
            font-size: 14px;
        }

        input:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 3px #dbeafe;
        }

        button {
            width: 100%;
            padding: 14px;
            border: none;
            border-radius: 9px;
            background: #2563eb;
            color: white;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.2s;
        }

        button:hover {
            background: #1d4ed8;
        }

        .hasil {
            margin-top: 25px;
            padding: 20px;
            border-radius: 12px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            line-height: 2;
            color: #334155;
        }

        .hasil h3 {
            margin-bottom: 10px;
            color: #1e293b;
        }

        .lulus {
            color: #15803d;
            font-weight: bold;
        }

        .remedial {
            color: #dc2626;
            font-weight: bold;
        }

        .pesan {
            margin-top: 18px;
            padding: 12px;
            border-radius: 8px;
            background: #fee2e2;
            color: #b91c1c;
            font-size: 14px;
        }

        .footer {
            margin-top: 25px;
            text-align: center;
            color: #94a3b8;
            font-size: 12px;
        }
    </style>
</head>

<body>

<div class="container">

    <div class="header">
        <div class="icon">✓</div>
        <h1>Penilaian Ujian</h1>
        <p class="subtitle">Silakan masukkan data untuk melihat hasil ujian.</p>
    </div>

    <form method="POST" action="">

        <label for="nama">Nama Lengkap</label>
        <input
            type="text"
            id="nama"
            name="nama"
            placeholder="Masukkan nama lengkap"
            value="<?= aman($nama) ?>"
            required
        >

        <label for="email">Alamat Email</label>
        <input
            type="email"
            id="email"
            name="email"
            placeholder="contoh@email.com"
            value="<?= aman($email) ?>"
            required
        >

        <label for="nilai">Nilai Ujian</label>
        <input
            type="number"
            id="nilai"
            name="nilai"
            placeholder="Masukkan nilai 0 - 100"
            min="0"
            max="100"
            value="<?= aman($nilai) ?>"
            required
        >

        <button type="submit">Periksa Hasil Ujian</button>

    </form>

    <?php if ($pesan != ""): ?>
        <div class="pesan">
            <?= aman($pesan) ?>
        </div>
    <?php endif; ?>

    <?php if ($status != ""): ?>
        <div class="hasil">
            <h3>Hasil Penilaian</h3>

            Nama: <?= aman($nama) ?><br>
            Email: <?= aman($email) ?><br>
            Nilai Ujian: <?= aman($nilai) ?><br>

            Status:
            <?php if ($status == "Lulus"): ?>
                <span class="lulus">LULUS</span>
            <?php elseif ($status == "Remedial"): ?>
                <span class="remedial">REMEDIAL</span>
            <?php else: ?>
                <strong>Nilai tepat 70</strong>
            <?php endif; ?>
        </div>
    <?php endif; ?>

    <div class="footer">
        Praktikum Pemrograman PHP 1
    </div>

</div>

</body>
</html>
