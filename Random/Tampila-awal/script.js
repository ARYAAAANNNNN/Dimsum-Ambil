// 1. Menangkap elemen HTML berdasarkan ID
const titleElement = document.getElementById('dynamic-title');
const descElement = document.getElementById('dynamic-desc');
const btnSignUp = document.getElementById('btn-signup');
const btnSignIn = document.getElementById('btn-signin');

// 2. Menambahkan aksi ketika tombol SIGN UP diklik
btnSignUp.addEventListener('click', function() {
  // Mengubah teks di panel kiri
  titleElement.innerHTML = "Join Us!<br>Create Your<br>Account";
  descElement.textContent = "Fill in your details to get started.";
  
  // Memberikan feedback visual sederhana
  alert("Sistem akan menampilkan form Pendaftaran (Sign Up).");
});

// 3. Menambahkan aksi ketika tombol SIGN IN diklik
btnSignIn.addEventListener('click', function() {
  // Mengubah teks di panel kiri kembali/berbeda
  titleElement.innerHTML = "Welcome Back!<br>Sign In to<br>Continue";
  descElement.textContent = "Enter your credentials to access your account.";
  
  // Memberikan feedback visual sederhana
  alert("Sistem akan menampilkan form Masuk (Sign In).");
});