import { useState, useEffect } from 'react';
import './App.css';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

/* =========================================
   ICONOS VECTORIALES (SVG)
   ========================================= */
const Icons = {
  Butterfly: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18"/>
      <path d="M12 8c2.5-3 6.5-4 9.5-1s-2.5 8-9.5 5"/>
      <path d="M12 8c-2.5-3-6.5-4-9.5-1s2.5 8 9.5 5"/>
      <path d="M12 16c2.5 1 5.5 2 7.5 0s1-5-7.5-6"/>
      <path d="M12 16c-2.5 1-5.5 2-7.5 0s-1-5 7.5-6"/>
    </svg>
  ),
  Cart: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  Heart: ({filled}) => <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke={filled ? "currentColor" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  Search: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Trash: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  Home: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  LogOut: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  LogIn: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>,
  ArrowLeft: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Plus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Minus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Shield: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Star: ({filled}) => <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Facebook: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  Instagram: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  Close: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
};

// === COMPONENTE ZOOM ===
const ImageZoom = ({ src, alt }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [show, setShow] = useState(false);
  const handleMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    setPos({ x: ((e.pageX - left)/width)*100, y: ((e.pageY - top)/height)*100 });
    setShow(true);
  };
  return (
    <div className="img-zoom-wrapper" onMouseMove={handleMove} onMouseLeave={()=>setShow(false)} onTouchStart={()=>setShow(false)}>
      <img src={src} alt={alt} className="img-main" />
      {show && <div className="img-lens" style={{backgroundImage:`url(${src})`, backgroundPosition:`${pos.x}% ${pos.y}%`}} />}
    </div>
  );
};

// === ESTRELLAS ===
const RatingStars = () => (
  <div className="rating-stars">
    <span className="star-icon filled"><Icons.Star filled/></span>
    <span className="star-icon filled"><Icons.Star filled/></span>
    <span className="star-icon filled"><Icons.Star filled/></span>
    <span className="star-icon filled"><Icons.Star filled/></span>
    <span className="star-icon"><Icons.Star/></span>
    <span className="rating-text">(4.8)</span>
  </div>
);

function App() {
  // === 1. ESTADO DE USUARIO ===
  const [usuario, setUsuario] = useState(() => {
    const saved = localStorage.getItem('vfashion_user');
    return saved ? JSON.parse(saved) : null;
  });

  // === 2. LÓGICA DE CARRITO INTELIGENTE (Por Usuario) ===
  const getCartKey = (user) => user ? `vfashion_cart_${user.sub}` : 'vfashion_cart_guest';

  const [carrito, setCarrito] = useState(() => {
    // Carga inicial: intenta cargar el del usuario guardado o el de invitado
    const savedUser = localStorage.getItem('vfashion_user');
    const userObj = savedUser ? JSON.parse(savedUser) : null;
    const key = getCartKey(userObj);
    const savedCart = localStorage.getItem(key);
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [listaDeseos, setListaDeseos] = useState(() => {
    const saved = localStorage.getItem('vfashion_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [baseDatos, setBaseDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [toast, setToast] = useState({ show: false, msg: '', type: 'info' });
  const [procesandoPago, setProcesandoPago] = useState(false);
  const [mostrarLoginModal, setMostrarLoginModal] = useState(false); 

  const [paginaActual, setPaginaActual] = useState('inicio');
  const [prodSel, setProdSel] = useState(null);
  const [tallaSel, setTallaSel] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtroGenero, setFiltroGenero] = useState('Todos');

  // === EFECTOS DE PERSISTENCIA ===
  
  // Guardar usuario
  useEffect(() => { 
    if(usuario) localStorage.setItem('vfashion_user', JSON.stringify(usuario));
    else localStorage.removeItem('vfashion_user');
  }, [usuario]);
  
  // Guardar carrito en la LLAVE CORRECTA cada vez que cambie el carrito
  useEffect(() => { 
    const key = getCartKey(usuario);
    localStorage.setItem(key, JSON.stringify(carrito)); 
  }, [carrito, usuario]);

  // Cambiar de carrito cuando cambia el usuario (Login/Logout)
  useEffect(() => {
    const key = getCartKey(usuario);
    const savedCart = localStorage.getItem(key);
    // Si existe carrito para este usuario (o invitado), cárgalo. Si no, vacío.
    setCarrito(savedCart ? JSON.parse(savedCart) : []);
  }, [usuario]); 

  // Guardar deseos (Global por dispositivo, simplificado)
  useEffect(() => { localStorage.setItem('vfashion_wishlist', JSON.stringify(listaDeseos)); }, [listaDeseos]);

  // === SONIDOS ===
  const playSound = (type) => {
    const audios = {
      click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
      pop: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3', 
      success: 'https://assets.mixkit.co/active_storage/sfx/2578/2578-preview.mp3'
    };
    try { new Audio(audios[type] || audios.pop).play().catch(()=>{}); } catch(e) {}
  };

  // === CARGA DATOS (OFFLINE FIRST) ===
  useEffect(() => {
    // 1. Cargar caché local primero para velocidad/offline
    const cachedData = localStorage.getItem('vfashion_db_cache');
    if (cachedData) {
      setBaseDatos(JSON.parse(cachedData));
      setCargando(false);
    }

    // 2. Actualizar desde internet
    fetch("https://sheetdb.io/api/v1/71lnzrk0vyixb")
      .then(res => res.json())
      .then(data => {
        const limpios = data.map(prod => ({
          ...prod,
          precio: Number(prod.precio),
          tallas: typeof prod.tallas === 'string' ? prod.tallas.split(',').map(t=>t.trim()) : (Array.isArray(prod.tallas) ? prod.tallas : ["Unitalla"]),
          descripcion: prod.descripcion || "Nueva Colección 2025. Calidad premium y diseño exclusivo."
        }));
        setBaseDatos(limpios);
        localStorage.setItem('vfashion_db_cache', JSON.stringify(limpios)); // Actualizar caché
        if(!cachedData) setTimeout(() => setCargando(false), 800);
      })
      .catch((err) => {
        console.log("Modo Offline activo o error de red", err);
        if(!cachedData) setCargando(false);
      });
  }, []);

  // === AUTH & FUSIÓN DE CARRITOS ===
  const loginExitoso = (res) => {
    try { 
      const userDecoded = jwtDecode(res.credential);
      
      // Guardar el carrito actual de invitado antes de cambiar de usuario
      const guestCart = [...carrito];

      setUsuario(userDecoded); 
      setMostrarLoginModal(false);
      playSound('success'); 
      showToast('¡Sesión iniciada!', 'success');

      // FUSIÓN INTELIGENTE: Si tenía cosas en el carrito como invitado, pasarlas a la cuenta
      if(guestCart.length > 0) {
        setTimeout(() => {
            const userKey = `vfashion_cart_${userDecoded.sub}`;
            const userSavedCart = JSON.parse(localStorage.getItem(userKey) || "[]");
            
            // Combinar arrays
            const merged = [...userSavedCart];
            guestCart.forEach(item => {
                const exists = merged.find(i => i.uniqueId === item.uniqueId);
                if(exists) exists.cant += item.cant;
                else merged.push(item);
            });

            setCarrito(merged); // Actualiza estado (que disparará el guardado en la llave del usuario)
            localStorage.setItem('vfashion_cart_guest', '[]'); // Limpiar carrito invitado
            showToast('Tus productos se han movido a tu cuenta');
        }, 100);
      }

    } 
    catch (e) { console.error(e); }
  };
  
  const cerrarSesion = () => { 
    if(confirm("¿Cerrar sesión?")) {
      setUsuario(null); 
      setPaginaActual('inicio'); 
      showToast('Sesión cerrada');
    }
  };
  
  const irA = (pag) => { 
    setPaginaActual(pag); 
    window.scrollTo(0,0); 
    playSound('click'); 
    setTallaSel(null); 
  };

  const showToast = (msg, type='info') => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ ...toast, show: false }), 3000);
  };

  const agregarCarrito = (prod, talla) => {
    if(!talla) { alert("⚠️ Selecciona una talla."); return; }
    const uniqueId = `${prod.id}-${talla}`;
    setCarrito(prev => {
      const existe = prev.find(i => i.uniqueId === uniqueId);
      return existe ? prev.map(i => i.uniqueId === uniqueId ? {...i, cant: i.cant+1} : i) : [...prev, {...prod, uniqueId, tallaElegida: talla, cant:1}];
    });
    playSound('pop');
    showToast(`Agregado al Carrito: ${prod.nombre}`);
  };

  const vaciarCarrito = () => {
    if(confirm("¿Vaciar el Carrito?")) { setCarrito([]); playSound('pop'); showToast("Carrito vaciado"); }
  };

  const modificarCant = (uid, delta) => {
    setCarrito(prev => prev.map(i => i.uniqueId === uid ? { ...i, cant: Math.max(1, i.cant+delta) } : i));
    playSound('click');
  };
  
  const eliminarItem = (uid) => {
    setCarrito(prev => prev.filter(i => i.uniqueId !== uid));
    playSound('pop');
  };

  const toggleDeseos = (e, prod) => {
    e.stopPropagation();
    const ex = listaDeseos.some(i => i.id === prod.id);
    setListaDeseos(prev => ex ? prev.filter(i => i.id !== prod.id) : [...prev, prod]);
    playSound('pop');
    showToast(ex ? "Eliminado de favoritos" : "Guardado en favoritos");
  };

  const comprarAhora = (prod, talla) => {
    if(!talla) { alert("⚠️ Selecciona talla."); return; }
    
    // Si no está logueado, GUARDAMOS intención y pedimos login
    if (!usuario) {
        setMostrarLoginModal(true);
        return;
    }

    setCarrito([]); 
    agregarCarrito(prod, talla); 
    setPaginaActual('carrito'); 
    setTimeout(() => tramitarPedidoLocal(), 500);
  };

  // CHECKOUT LOCAL
  const tramitarPedidoLocal = () => {
    if(carrito.length === 0) return;
    
    // VALIDACIÓN LOGIN OBLIGATORIO
    if (!usuario) {
        setMostrarLoginModal(true);
        playSound('pop');
        return;
    }

    setProcesandoPago(true);
    playSound('click');
    setTimeout(() => {
      setProcesandoPago(false);
      setCarrito([]); // Esto vacía el carrito del usuario actual en LS gracias al useEffect
      playSound('success');
      alert(`¡Compra Exitosa!\nGracias ${usuario.given_name}, tu pedido ha sido confirmado.`);
      irA('inicio');
    }, 2500);
  };

  const filtrados = baseDatos.filter(p => {
    const txt = (p.nombre+p.marca).toLowerCase().includes(busqueda.toLowerCase());
    const gen = filtroGenero === 'Todos' || p.genero === filtroGenero || p.genero === 'Unisex';
    return txt && gen;
  });

  const total = carrito.reduce((a,b) => a + (b.precio * b.cant), 0);

  // === RENDER ===
  return (
    <div className="app-shell">
      {/* MODAL DE LOGIN (Overlay) */}
      {mostrarLoginModal && (
        <div className="modal-overlay fade-in">
            <div className="login-card-modal">
                <button className="close-modal-btn" onClick={() => setMostrarLoginModal(false)}><Icons.Close/></button>
                <div className="logo-brand">
                  <span className="icon-brand"><Icons.Butterfly/></span>
                  <h2>Inicia Sesión</h2>
                </div>
                <p>Necesitas identificarte para finalizar tu compra y guardar tu pedido.</p>
                <div className="g-wrap-modal">
                    <GoogleLogin onSuccess={loginExitoso} onError={()=>alert('Error')} theme="filled_blue" shape="pill" width="250"/>
                </div>
                <p className="secure-msg-modal"><Icons.Shield/> Acceso Seguro</p>
            </div>
        </div>
      )}

      <nav className="navbar-pro">
        <div className="nav-inner">
          <div className="logo" onClick={()=>irA('inicio')}>
            <Icons.Butterfly/> VFASHION<span className="dot">.</span>
          </div>
          <div className="search-container">
            <div className="search-icon"><Icons.Search/></div>
            <input placeholder="Buscar prendas..." value={busqueda} onChange={e=>setBusqueda(e.target.value)}/>
          </div>
          <div className="nav-actions desktop">
            <div className="action-item" onClick={()=>irA('deseos')}>
               <Icons.Heart filled={listaDeseos.length>0}/>
               <span className="lbl">Favoritos</span>
            </div>
            <div className="action-item" onClick={()=>irA('carrito')}>
               <Icons.Cart/>
               <span className="lbl">Carrito</span>
               {carrito.length>0 && <span className="badge">{carrito.reduce((a,b)=>a+b.cant,0)}</span>}
            </div>
            
            {/* PERFIL / LOGIN */}
            {usuario ? (
                <div className="user-profile-container">
                    <img src={usuario.picture} alt="Perfil" className="user-avatar" title={usuario.name}/>
                    <div className="user-info-text">Hola, {usuario.given_name}</div>
                    <button className="btn-logout-header" onClick={cerrarSesion} title="Cerrar Sesión">
                    <Icons.LogOut/>
                    </button>
                </div>
            ) : (
                <div className="user-profile-container guest">
                    <button className="btn-login-header" onClick={() => setMostrarLoginModal(true)}>
                        <Icons.LogIn/> Ingresar
                    </button>
                </div>
            )}
          </div>
        </div>
      </nav>

      <main className="main-content">
        {paginaActual === 'inicio' && (
          <>
            <section className="hero fade-in">
              <div className="hero-content">
                <h1>Nueva Colección 2025</h1>
                <p className="hero-subtitle">Calidad premium y diseño exclusivo</p>
                <button className="btn-lg" onClick={()=>{setFiltroGenero('Todos'); setBusqueda(''); window.scrollTo(0, 500); playSound('click')}}>Ver Todo</button>
              </div>
            </section>
            <section className="cat-row">
              {['Todos', 'Hombre', 'Mujer', 'Unisex'].map(c => (
                <div key={c} className={`cat-bubble ${filtroGenero===c?'active':''}`} onClick={()=>{setFiltroGenero(c); playSound('click');}}>
                  <div className="cat-icon">{c[0]}</div><span>{c}</span>
                </div>
              ))}
            </section>
            <section className="products-grid">
              {cargando ? Array(4).fill(0).map((_,i)=><div key={i} className="skeleton-card"><div className="sk-img"/><div className="sk-txt"/></div>) :
               filtrados.length === 0 ? 
               <div className="empty-search"><p>No hay resultados.</p><button className="btn-secondary" onClick={()=>{setFiltroGenero('Todos'); setBusqueda('')}}>Ver Todo</button></div> :
               filtrados.map(p => (
                 <div key={p.id} className="pro-card fade-in" onClick={()=>{setProdSel(p); irA('detalle');}}>
                   <div className="pro-img-box">
                     <img src={p.img} onError={e=>e.target.src='https://placehold.co/300'} alt={p.nombre}/>
                     <button className="fav-btn-card" onClick={(e)=>toggleDeseos(e, p)}>
                       <Icons.Heart filled={listaDeseos.some(i=>i.id===p.id)}/>
                     </button>
                   </div>
                   <div className="pro-info">
                     <span className="pro-brand">{p.marca}</span>
                     <h3>{p.nombre}</h3>
                     <RatingStars />
                     <div className="pro-footer">
                       <span className="pro-price">${p.precio.toLocaleString()}</span>
                       <button className="btn-icon" onClick={(e)=>{e.stopPropagation(); setProdSel(p); irA('detalle');}}><Icons.Cart/></button>
                     </div>
                   </div>
                 </div>
               ))
              }
            </section>
          </>
        )}

        {/* DETALLE */}
        {paginaActual === 'detalle' && prodSel && (
          <div className="detail-view fade-in">
            <button className="btn-back" onClick={()=>irA('inicio')}><Icons.ArrowLeft/> VOLVER</button>
            <div className="detail-grid">
              <div className="detail-media"><ImageZoom src={prodSel.img} alt={prodSel.nombre}/></div>
              <div className="detail-info">
                <div className="detail-head">
                   <span className="detail-brand">VFASHION EXCLUSIVE</span>
                   <button className="btn-ghost" onClick={(e)=>toggleDeseos(e, prodSel)}><Icons.Heart filled={listaDeseos.some(i=>i.id===prodSel.id)}/></button>
                </div>
                <h1>{prodSel.nombre}</h1>
                <div className="detail-price">${prodSel.precio.toLocaleString()}</div>
                <RatingStars />
                <p className="detail-desc">{prodSel.descripcion}</p>
                <div className="sizes-section">
                  <label>SELECCIONA TALLA:</label>
                  <div className="sizes-list">
                    {prodSel.tallas.map(t=>(<button key={t} className={`size-btn ${tallaSel===t?'selected':''}`} onClick={()=>setTallaSel(t)}>{t}</button>))}
                  </div>
                </div>
                <div className="detail-actions-col">
                  <button className={`btn-primary btn-block ${!tallaSel?'disabled':''}`} onClick={()=>agregarCarrito(prodSel, tallaSel)}>
                    AGREGAR AL CARRITO
                  </button>
                  <button className={`btn-secondary btn-block ${!tallaSel?'disabled':''}`} onClick={()=>comprarAhora(prodSel, tallaSel)}>
                    COMPRAR AHORA
                  </button>
                </div>
                <div className="features-grid"><div className="feat"><Icons.Shield/> Garantía</div><div className="feat"><Icons.Check/> Stock</div></div>
              </div>
            </div>
          </div>
        )}

        {/* CARRITO (FLECHAS) */}
        {paginaActual === 'carrito' && (
          <div className="cart-page fade-in">
             <div className="cart-header">
               <h2>Tu Carrito ({carrito.reduce((a,b)=>a+b.cant,0)})</h2>
               {carrito.length > 0 && <button className="btn-clear" onClick={vaciarCarrito}>Vaciar Carrito</button>}
             </div>

            {carrito.length === 0 ? <div className="empty-state"><p>Tu carrito está vacío.</p><button className="btn-primary" onClick={()=>irA('inicio')}>Ir a comprar</button></div> : (
              <div className="cart-layout">
                <div className="cart-items">
                  {carrito.map(i => (
                    <div key={i.uniqueId} className="cart-item">
                      <div className="cart-img-wrapper">
                        <img src={i.img} className="cart-thumb" alt={i.nombre}/>
                      </div>
                      <div className="cart-details">
                        <h4>{i.nombre}</h4>
                        <p className="cart-meta">Talla: <b>{i.tallaElegida}</b></p>
                        <div className="qty-control-arrow">
                          <button onClick={()=>modificarCant(i.uniqueId,-1)} title="Menos"><Icons.Minus/></button>
                          <span className="qty-val">{i.cant}</span>
                          <button onClick={()=>modificarCant(i.uniqueId,1)} title="Más"><Icons.Plus/></button>
                        </div>
                      </div>
                      <div className="cart-end">
                        <div className="item-total">${(i.precio*i.cant).toLocaleString()}</div>
                        <button className="btn-trash-text" onClick={()=>eliminarItem(i.uniqueId)}>Eliminar</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <h3>Resumen</h3>
                  <div className="sum-row"><span>Subtotal</span><span>${total.toLocaleString()}</span></div>
                  <div className="sum-row highlight"><span>Envío</span><span>Gratis</span></div>
                  <div className="sum-divider"/>
                  <div className="sum-total"><span>Total</span><span>${total.toLocaleString()}</span></div>
                  
                  {/* Botón de pago con lógica de login */}
                  <button className="btn-primary btn-block" disabled={procesandoPago} onClick={tramitarPedidoLocal}>
                    {procesandoPago ? 'Procesando...' : (usuario ? 'PAGAR AHORA' : 'INICIAR SESIÓN Y PAGAR')}
                  </button>
                  <p className="secure-msg"><Icons.Shield/> Compra Segura</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* FAVORITOS */}
        {paginaActual === 'deseos' && (
          <div className="wish-page fade-in">
            <h2>Tus Favoritos</h2>
            <div className="products-grid">
              {listaDeseos.length === 0 ? <div className="empty-search"><p>No tienes favoritos.</p></div> : listaDeseos.map(p => (
                <div key={p.id} className="pro-card" onClick={()=>{setProdSel(p); irA('detalle')}}>
                   <div className="pro-img-box"><img src={p.img} alt={p.nombre}/></div>
                   <div className="pro-info"><h4>{p.nombre}</h4><span className="pro-price">${p.precio.toLocaleString()}</span></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
          <div className="footer-content">
            <div className="footer-col"><h4>VFASHION</h4><a>Nosotros</a><a>Tiendas</a></div>
            <div className="footer-col"><h4>AYUDA</h4><a>Envíos</a><a>Guía de Tallas</a></div>
            <div className="footer-col"><h4>LEGAL</h4><a>Términos</a><a>Privacidad</a></div>
            <div className="footer-col"><h4>SOCIAL</h4><div className="social-icons"><button><Icons.Facebook/></button><button><Icons.Instagram/></button></div></div>
          </div>
          <div className="footer-bottom">© 2025 VFASHION Boutique.</div>
      </footer>

      <div className={`toast-notification ${toast.show ? 'show' : ''}`}><span>{toast.msg}</span></div>
      
      {/* NAV MOVIL CON PERFIL */}
      <div className="mobile-nav">
        <button onClick={()=>irA('inicio')} className={paginaActual==='inicio'?'active':''}><Icons.Home/></button>
        <button onClick={()=>irA('deseos')} className={paginaActual==='deseos'?'active':''}><Icons.Heart filled={listaDeseos.length>0}/></button>
        <button onClick={()=>irA('carrito')} className={paginaActual==='carrito'?'active':''}>
            <div className="rel-icon"><Icons.Cart/>{carrito.length>0 && <span className="dot-badge"/>}</div>
        </button>
        
        {/* Lógica de perfil móvil */}
        {usuario ? (
            <button onClick={cerrarSesion} className="profile-mobile-btn">
               <img src={usuario.picture} className="avatar-mobile" alt="Perfil"/>
            </button>
        ) : (
            <button onClick={() => setMostrarLoginModal(true)} className="profile-mobile-btn">
                <Icons.LogIn/>
            </button>
        )}
      </div>
    </div>
  )
}

export default App