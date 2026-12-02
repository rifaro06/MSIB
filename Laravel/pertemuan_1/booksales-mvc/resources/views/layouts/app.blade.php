<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'BookSales MVC — Laravel Pertemuan 1')</title>
    <style>
        :root {
            --bg-obsidian: #090d16;
            --bg-surface: #111827;
            --bg-card: rgba(18, 24, 38, 0.88);
            --border-glass: rgba(255, 255, 255, 0.1);
            --text-primary: #f8fafc;
            --text-secondary: #94a3b8;
            --accent-cyan: #38bdf8;
            --accent-violet: #8b5cf6;
            --primary-gradient: linear-gradient(135deg, #8b5cf6 0%, #6366f1 55%, #06b6d4 100%);
        }

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
            background-color: var(--bg-obsidian);
            background-image:
                radial-gradient(circle at 12% 8%, rgba(139, 92, 246, 0.15), transparent 36%),
                radial-gradient(circle at 88% 12%, rgba(6, 182, 212, 0.12), transparent 34%);
            color: var(--text-primary);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            line-height: 1.5;
        }

        .container {
            width: 100%;
            max-width: 1140px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* Navbar */
        .navbar {
            background: rgba(9, 13, 22, 0.9);
            backdrop-filter: blur(16px);
            border-bottom: 1px solid var(--border-glass);
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .navbar-inner {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 0;
        }

        .brand {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            color: var(--text-primary);
            font-weight: 800;
            font-size: 1.15rem;
            letter-spacing: -0.02em;
        }

        .brand-icon {
            width: 36px;
            height: 36px;
            border-radius: 10px;
            background: var(--primary-gradient);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 1rem;
            color: #ffffff;
            box-shadow: 0 0 18px rgba(139, 92, 246, 0.35);
        }

        .brand-accent {
            color: var(--accent-cyan);
        }

        .brand-tag {
            font-size: 0.68rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            color: var(--accent-cyan);
            background: rgba(6, 182, 212, 0.14);
            border: 1px solid rgba(6, 182, 212, 0.28);
            padding: 2px 8px;
            border-radius: 6px;
        }

        .nav-links {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
        }

        .nav-link {
            text-decoration: none;
            color: var(--text-secondary);
            font-weight: 600;
            font-size: 0.92rem;
            padding: 8px 16px;
            border-radius: 999px;
            border: 1px solid transparent;
            transition: all 0.2s ease;
        }

        .nav-link:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.06);
        }

        .nav-link.active {
            color: #ffffff;
            background: linear-gradient(135deg, rgba(139, 92, 246, 0.24), rgba(6, 182, 212, 0.16));
            border-color: rgba(139, 92, 246, 0.45);
        }

        /* Main Content */
        main {
            flex: 1;
            padding: 32px 0 48px;
        }

        .page-header {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: flex-end;
            gap: 16px;
            margin-bottom: 24px;
        }

        .page-badge {
            display: inline-block;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--accent-cyan);
            background: rgba(6, 182, 212, 0.12);
            border: 1px solid rgba(6, 182, 212, 0.3);
            padding: 4px 10px;
            border-radius: 999px;
            margin-bottom: 8px;
        }

        .page-title {
            margin: 0 0 6px;
            font-size: 1.75rem;
            font-weight: 800;
            letter-spacing: -0.02em;
        }

        .page-subtitle {
            margin: 0;
            color: var(--text-secondary);
            font-size: 0.94rem;
        }

        .count-pill {
            background: rgba(139, 92, 246, 0.16);
            border: 1px solid rgba(139, 92, 246, 0.35);
            color: #ddd6fe;
            padding: 8px 16px;
            border-radius: 12px;
            font-size: 0.88rem;
            font-weight: 700;
            white-space: nowrap;
        }

        /* Card & Responsive Table */
        .glass-card {
            background: var(--bg-card);
            border: 1px solid var(--border-glass);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
        }

        .table-responsive {
            width: 100%;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            min-width: 680px;
        }

        thead th {
            text-align: left;
            font-size: 0.74rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: var(--text-secondary);
            background: rgba(15, 23, 42, 0.78);
            border-bottom: 1px solid var(--border-glass);
            padding: 14px 18px;
            white-space: nowrap;
        }

        tbody td {
            padding: 15px 18px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            font-size: 0.92rem;
            vertical-align: middle;
        }

        tbody tr:last-child td {
            border-bottom: none;
        }

        tbody tr:hover {
            background: rgba(255, 255, 255, 0.035);
        }

        .slug-badge {
            display: inline-block;
            font-family: Consolas, ui-monospace, monospace;
            font-size: 0.78rem;
            font-weight: 600;
            color: var(--accent-cyan);
            background: rgba(6, 182, 212, 0.12);
            border: 1px solid rgba(6, 182, 212, 0.28);
            padding: 3px 9px;
            border-radius: 8px;
            white-space: nowrap;
        }

        .pill-badge {
            display: inline-block;
            font-size: 0.8rem;
            font-weight: 600;
            color: #e2e8f0;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            padding: 4px 10px;
            border-radius: 999px;
            white-space: nowrap;
        }

        .text-muted {
            color: var(--text-secondary);
        }

        .text-cyan {
            color: var(--accent-cyan);
        }

        .fw-bold {
            font-weight: 700;
        }

        /* Footer */
        footer {
            border-top: 1px solid var(--border-glass);
            background: rgba(6, 9, 16, 0.8);
            padding: 18px 0;
            font-size: 0.85rem;
            color: var(--text-secondary);
        }

        .footer-inner {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
        }

        @media (max-width: 640px) {
            .page-title {
                font-size: 1.45rem;
            }
            main {
                padding: 22px 0 36px;
            }
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="container navbar-inner">
            <a href="{{ route('genres.index') }}" class="brand">
                <span class="brand-icon">B</span>
                <span>BOOK<span class="brand-accent">SALES</span></span>
                <span class="brand-tag">LARAVEL MVC</span>
            </a>

            <div class="nav-links" role="navigation" aria-label="Navigasi Utama">
                <a href="{{ route('genres.index') }}"
                   class="nav-link {{ request()->routeIs('genres.*') ? 'active' : '' }}">
                    Data Genre
                </a>
                <a href="{{ route('authors.index') }}"
                   class="nav-link {{ request()->routeIs('authors.*') ? 'active' : '' }}">
                    Data Author
                </a>
            </div>
        </div>
    </nav>

    <main>
        <div class="container">
            @yield('content')
        </div>
    </main>

    <footer>
        <div class="container footer-inner">
            <span>&copy; {{ date('Y') }} <strong>BookSales Laravel MVC</strong> &bull; Riez Rafa Roro (0110224034)</span>
            <span class="text-cyan">Laravel Pertemuan 1 &bull; Implementasi Model, Controller &amp; Blade View</span>
        </div>
    </footer>
</body>
</html>
