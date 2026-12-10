<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BIOYUG Admin Login | Gallery Management</title>
  <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{{ asset('css/admin.css') }}" />
</head>
<body>
  <div class="bio-top-bar">
    <span>BIOYUG &mdash; A Brand of Shirke's Ashok Extrutech</span>
    <span>Admin Control Panel &bull; Vadodara, Gujarat</span>
  </div>

  <main class="login-shell">
    <section class="login-card" aria-labelledby="loginHeading">
      <div class="login-logo">
        <img src="{{ asset('images/logo.png') }}" alt="BIOYUG Logo" />
        <span class="admin-brand-badge">Admin Portal</span>
      </div>

      <h1 class="login-title" id="loginHeading">Welcome <span>Back</span></h1>
      <p class="login-sub">Sign in to add, organize, or remove photos on the BIOYUG Gallery page.</p>

      @if (session('status'))
        <div class="admin-alert admin-alert--success">{{ session('status') }}</div>
      @endif

      @if ($errors->any())
        <div class="admin-alert admin-alert--error">{{ $errors->first() }}</div>
      @endif

      <form method="POST" action="{{ route('login.submit') }}">
        @csrf

        <div class="form-group">
          <label for="email">Admin Email</label>
          <input id="email" type="email" name="email" class="form-control" value="{{ old('email', 'admin@bioyug.com') }}" required autofocus />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input id="password" type="password" name="password" class="form-control" placeholder="Enter your password" required />
        </div>

        <label class="checkbox-row">
          <input type="checkbox" name="remember" checked />
          <span>Keep me signed in on this device</span>
        </label>

        <button type="submit" class="btn-bio-green" style="width: 100%;">
          Sign In to Admin Panel &rarr;
        </button>
      </form>

      <div class="login-hint">
        <strong>Default Admin:</strong> <code>admin@bioyug.com</code><br />
        <strong>Password:</strong> <code>Bioyug@2026</code>
      </div>
    </section>
  </main>
</body>
</html>
