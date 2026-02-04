r = '#aaa';
e.target.style.background = 'transparent';
                        }}>
  <span style={{ fontSize: '20px' }}>🔒</span>
                        Privacy Policy
                    </Link >

  <Link to="/faq" style={{
    textDecoration: 'none',
    color: '#aaa',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'all 0.3s',
    padding: '10px 20px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  }}
    onMouseEnter={(e) => {
      e.target.style.color = '#fff';
      e.target.style.background = 'rgba(255,255,255,0.05)';
    }}
    onMouseLeave={(e) => {
      e.target.style.color = '#aaa';
      e.target.style.background = 'transparent';
    }}>
    <span style={{ fontSize: '20px' }}>❓</span>
    FAQ
  </Link>
                </div >

  {/* Logo and Copyright */ }
  < div style = {{
  textAlign: 'center',
    marginTop: '50px',
      paddingTop: '30px',
        borderTop: '1px solid rgba(255,255,255,0.1)'
}}>
                    <div style={{
                        fontSize: '28px',
                        fontWeight: '800',
                        marginBottom: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                    }}>
                        <span style={{
                            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            CINEBOOK
                        </span>
                        <span style={{ fontSize: '24px' }}>🎬</span>
                    </div>
                    <div style={{
                        fontSize: '14px',
                        color: '#666',
                        marginTop: '10px'
                    }}>
                        © {new Date().getFullYear()} Cinebook Movie Booking System. All rights reserved.
                    </div>
                </div >
            </div >
        </footer >
    );
}

export default Footer;