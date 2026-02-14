'use client'

import { useState, useEffect, useRef } from 'react'

export default function ValentineApp() {
  const [currentScreen, setCurrentScreen] = useState('login')
  const [darkMode, setDarkMode] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [selectedMessage, setSelectedMessage] = useState('')
  const [customMessage, setCustomMessage] = useState('')

  // Theme toggle y persistencia
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved) setDarkMode(JSON.parse(saved))
  }, [])

  // Lógica de Login
  const checkLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const input = (e.currentTarget.elements[0] as HTMLInputElement).value.toLowerCase()
    
    if (input.includes('mis nalgas')) {
      setLoginError('')
      setCurrentScreen('storytelling')
    } else {
      setLoginError('Intenta nuevamente... 💕')
    }
  }

  const moveButtonNo = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget
    const randomX = Math.random() * 200 - 100
    const randomY = Math.random() * 200 - 100
    btn.style.transform = `translate(${randomX}px, ${randomY}px)`
  }

  // ENVÍO DIRECTO A TU NÚMERO
  const sendWhatsApp = () => {
    const message = selectedMessage || customMessage
    if (!message.trim()) {
      alert('Escribe un mensaje primero 💌')
      return
    }
    const phoneNumber = "584124669036" // Tu número configurado
    const encoded = encodeURIComponent(message)
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank')
  }

  const messages = [
    'Te amo mucho, ¡Feliz San Valentín! ❤️',
    '¡Eres lo mejor que me pasó! 💕',
    'Quiero estar siempre contigo 💑',
    'Te amo más cada día 🌹',
  ]

  const goBack = () => {
    if (currentScreen === 'storytelling') setCurrentScreen('login')
    if (currentScreen === 'question') setCurrentScreen('storytelling')
    if (currentScreen === 'response') setCurrentScreen('question')
    if (currentScreen === 'whatsapp') setCurrentScreen('storytelling') 
  }

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Montserrat', 'Segoe UI', sans-serif;
          overflow-x: hidden;
          transition: background-color 0.5s ease, color 0.5s ease;
          background: linear-gradient(135deg, #ffe5ec 0%, #fff0f5 100%);
          color: #333;
        }
        body.dark-mode {
          background: linear-gradient(135deg, #1a001a 0%, #330033 100%);
          color: #f0f0f0;
        }
      `}</style>

      {/* FLECHA ROSADA SIMPLE */}
      {currentScreen !== 'login' && (
        <button
          onClick={goBack}
          className="fixed top-5 left-5 z-50 text-4xl p-2 transition-transform hover:scale-125"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff69b4' }}
        >
          ←
        </button>
      )}

      {/* Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-5 right-5 z-40 bg-pink-500 hover:bg-pink-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl transition-all shadow-lg hover:scale-110"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <div className="min-h-screen flex flex-col items-center justify-center p-5">
        
        {/* LOGIN SCREEN */}
        {currentScreen === 'login' && (
          <div className="w-full max-w-md animate-in fade-in duration-500">
            <div className="bg-gradient-to-br from-pink-100 to-pink-50 dark:from-purple-900 dark:to-black rounded-3xl p-10 shadow-2xl text-center">
              <h1 className="text-5xl font-bold text-pink-500 mb-4 font-serif">♥️ Hola, Davielys ♥️</h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 font-light">¿Qué es lo que más me gusta de ti?</p>
              <form onSubmit={checkLogin} className="space-y-4">
                <input type="text" placeholder="Escribe aquí..." className="w-full px-6 py-4 border-2 border-pink-500 rounded-2xl font-semibold focus:outline-none focus:ring-4 focus:ring-pink-300 dark:bg-purple-950 dark:text-white dark:border-pink-400 text-black" autoComplete="off" />
                <button type="submit" className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-2xl font-bold text-lg uppercase shadow-lg hover:scale-105 transition-all">Continuar</button>
              </form>
              {loginError && <div className="text-red-500 font-semibold mt-4 animate-bounce">{loginError}</div>}
            </div>
          </div>
        )}

        {/* STORYTELLING SCREEN */}
        {currentScreen === 'storytelling' && (
          <div className="w-full min-h-screen animate-in fade-in duration-500 relative pb-20">
            <div className="max-w-5xl mx-auto px-4 py-8">
              <h1 className="text-5xl md:text-6xl font-bold text-center text-pink-500 font-serif mb-2 text-balance">¡Feliz San Valentín, Davielys Oriana!</h1>
              <p className="text-center text-gray-500 dark:text-gray-400 mb-12 text-lg italic">Mi Preciosa</p>
              <div className="flex flex-col items-center gap-10 mb-12 w-full max-w-2xl mx-auto">
                {[
                  { src: '/foto1.jpg', caption: 'Mi Niña hermosa', type: 'image' },
                  { src: '/video1.mp4', caption: 'Muñeca', type: 'video' },
                  { src: '/foto2.jpg', caption: 'Te quiero a pesar de tus locuras', type: 'image' },
                  { src: '/video2.mp4', caption: 'Tus ojos me enamoran', type: 'video' },
                  { src: '/foto3.jpg', caption: 'Junto a ti siempre', type: 'image' },
                ].map((item, idx) => (
                  <div key={idx} className="w-full animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${idx * 200}ms`, animationFillMode: 'forwards' }}>
                    <div className="bg-white dark:bg-purple-950 p-4 rounded-3xl shadow-2xl overflow-hidden">
                      {item.type === 'image' ? <img src={item.src} alt={item.caption} className="w-full h-auto max-h-[80vh] object-contain rounded-2xl" /> : <video className="w-full h-auto max-h-[80vh] rounded-2xl" controls autoPlay loop muted playsInline src={item.src} />}
                      <div className="mt-6 text-center text-2xl font-serif text-pink-600 dark:text-pink-300 italic">"{item.caption}"</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setCurrentScreen('question')} className="block mx-auto bg-pink-500 hover:bg-pink-600 text-white px-12 py-4 rounded-2xl font-bold text-lg uppercase shadow-lg hover:scale-105 transition-all mt-12 mb-10">Siguiente ➜</button>
          </div>
        )}

        {/* QUESTION SCREEN */}
        {currentScreen === 'question' && (
          <div className="w-full min-h-screen flex items-center justify-center p-5 animate-in fade-in duration-500">
            <div className="w-full max-w-md bg-gradient-to-br from-pink-100 to-pink-50 dark:from-purple-900 dark:to-black rounded-3xl p-12 shadow-2xl text-center">
              <h2 className="text-5xl font-bold text-pink-500 mb-12 font-serif">¿Quieres ser mi San Valentín?</h2>
              <div className="flex flex-col gap-6">
                <button onClick={() => setCurrentScreen('response')} className="bg-pink-500 hover:bg-pink-600 text-white py-4 px-8 rounded-2xl font-bold text-xl uppercase shadow-lg hover:scale-110 transition-all">SÍ ❤️</button>
                <button onClick={moveButtonNo} className="bg-gray-400 hover:bg-gray-500 text-white py-4 px-8 rounded-2xl font-bold text-xl uppercase shadow-lg transition-all">No</button>
              </div>
            </div>
          </div>
        )}

        {/* RESPONSE SCREEN */}
        {currentScreen === 'response' && (
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-2xl flex flex-col items-center justify-center gap-12 text-center">
              <h1 className="text-8xl font-bold text-pink-500 font-serif animate-pulse">Te Amo Princesa</h1>
            </div>
          </div>
        )}

        {/* WHATSAPP SCREEN */}
        {currentScreen === 'whatsapp' && (
          <div className="w-full min-h-screen flex items-center justify-center p-5 animate-in fade-in duration-500">
            <div className="w-full max-w-lg bg-gradient-to-br from-pink-100 to-pink-50 dark:from-purple-900 dark:to-black rounded-3xl p-10 shadow-2xl">
              <h3 className="text-4xl font-bold text-pink-500 mb-8 font-serif text-center">¿Qué sientes?</h3>
              <div className="space-y-3 mb-6">
                {messages.map((msg, idx) => (
                  <button key={idx} onClick={() => setSelectedMessage(msg)} className={`w-full p-4 rounded-2xl font-semibold transition-all ${selectedMessage === msg ? 'bg-pink-500 text-white' : 'bg-white text-pink-600 border-2 border-pink-500'}`}>{msg}</button>
                ))}
              </div>
              <textarea value={customMessage} onChange={(e) => setCustomMessage(e.target.value)} placeholder="O escribe tu mensaje..." className="w-full p-4 border-2 border-pink-500 rounded-2xl h-28 text-black" />
              <button onClick={sendWhatsApp} className="w-full mt-6 bg-green-500 text-white py-4 rounded-2xl font-bold text-lg uppercase shadow-lg hover:bg-green-600">Enviar por WhatsApp</button>
            </div>
          </div>
        )}
      </div>

      {/* CORAZÓN FLOTANTE */}
      {currentScreen !== 'login' && currentScreen !== 'whatsapp' && (
        <button
          onClick={() => setCurrentScreen('whatsapp')}
          className="fixed bottom-8 right-8 bg-red-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-3xl animate-bounce hover:scale-110 transition-all z-50"
        >
          ❤️
        </button>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&family=Playfair+Display:wght@700&display=swap');
      `}</style>
    </>
  )
}