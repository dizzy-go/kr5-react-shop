import { useEffect, useState } from 'react';
import { Heart, Menu, Moon, ShoppingBag, Sun, X, Zap } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';

function Brand() {
  return <Link to="/" className="brand"><span className="brand-mark"><Zap size={20} fill="currentColor" /></span>TechNova</Link>;
}

export function Header({ count, favoriteCount, mode, onTheme }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-row">
        <Brand />
        <nav id="primary-nav" aria-label="Основное меню" className={open ? 'nav nav-open' : 'nav'}>
          <NavLink to="/" end onClick={() => setOpen(false)}>Главная</NavLink>
          <NavLink to="/catalog" className={pathname.startsWith('/category/') ? 'active' : undefined}
            onClick={() => setOpen(false)}>Каталог</NavLink>
          <NavLink to="/order" onClick={() => setOpen(false)}>Оформление</NavLink>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button theme-toggle" onClick={onTheme}
            aria-label={mode === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}>
            {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <NavLink to="/favorites" className="icon-button" aria-label={`Избранное, ${favoriteCount}`} onClick={() => setOpen(false)}>
            <Heart size={20} />{favoriteCount > 0 && <span className="icon-count" aria-hidden="true">{favoriteCount}</span>}
          </NavLink>
          <NavLink to="/cart" className="cart-link" aria-label={`Корзина, ${count}`} onClick={() => setOpen(false)}>
            <ShoppingBag size={19} /><span className="cart-label">Корзина</span><span className="cart-count" aria-hidden="true">{count}</span>
          </NavLink>
          <button className="icon-button menu-button" type="button" aria-expanded={open} aria-controls="primary-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-row"><Brand /><p>Учебный проект · КР №5</p>
    <Link to="/catalog">Каталог</Link></div></footer>;
}

export function PageHeading({ title, children }) {
  useEffect(() => {
    document.title = `${title} — TechNova`;
  }, [title]);

  return <div className="page-heading"><Link to="/" className="breadcrumb">Главная</Link><h1>{title}</h1>{children}</div>;
}

export function HomeTitle() {
  useEffect(() => {
    document.title = 'TechNova — магазин электроники';
  }, []);
  return null;
}
