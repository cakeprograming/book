'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const RomanticBook = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isFlipping, setIsFlipping] = useState(false);

  const phrases = [
    "Eu sempre vou escolher você",
    "Eu nunca vou desistir de você",
    "Eu sempre estarei com você",
    "Você é meu lugar seguro",
    "Meu amor por você é eterno",
    "Você ilumina meus dias",
    "Com você, tudo faz sentido",
    "Você é meu lar",
    "Meu coração bate por você",
    "Você é minha felicidade",
    "Nosso amor é para sempre",
    "Cada momento com você é precioso",
    "Você é minha inspiração",
    "Juntos somos invencíveis",
    "Você completa minha vida",
    "Meu amor cresce a cada dia",
    "Você é meu sonho realizado",
    "Nossa história é única",
    "Você é minha razão de sorrir",
    "Sempre ao seu lado",
    "Você é minha estrela",
    "Nosso amor é mágico",
    "Você é especial demais",
    "Minha vida mudou com você",
    "Você é meu tudo",
    "Juntos para sempre",
    "Você me faz acreditar no amor",
    "Meu coração é seu",
    "Você é perfeita para mim",
    "Nosso amor é real"
  ];

  const getPageContent = (page: number) => {

    if (page === 1) {
      return (
        <div style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <Heart style={{ width: '64px', height: '64px', color: '#f9a8d4', marginBottom: '1.5rem' }} />
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: '#ec4899',
            marginBottom: '1rem',
            fontFamily: 'Playfair Display, serif'
          }}>
            Para Beca
          </h1>
          <p style={{
            fontSize: '1.5rem',
            color: '#f9a8d4',
            marginBottom: '2rem',
            fontFamily: 'Playfair Display, serif'
          }}>
            Um livro escrito com amor
          </p>
          <div style={{ marginTop: '2rem', color: '#fcc9e3', fontSize: '1.125rem' }}>
            <p>19 de novembro</p>
            <p style={{ marginTop: '0.5rem' }}>♡</p>
          </div>
        </div>
      );
    }

    if (page === 200) {
      return (
        <div style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: '1.5rem',
            color: '#ec4899',
            marginBottom: '1.5rem',
            fontFamily: 'Playfair Display, serif'
          }}>
            Obrigado por existir
          </p>
          <p style={{
            fontSize: '1.25rem',
            color: '#f9a8d4',
            marginBottom: '1rem',
            fontFamily: 'Playfair Display, serif'
          }}>
            Por me fazer acreditar no amor verdadeiro
          </p>
          <p style={{
            fontSize: '1.125rem',
            color: '#fcc9e3',
            marginBottom: '2rem',
            fontFamily: 'Playfair Display, serif'
          }}>
            Por ser você, simplesmente você
          </p>
          <div style={{ marginTop: '2rem' }}>
            <p style={{ color: '#f9a8d4', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Te amo para sempre</p>
            <p style={{ color: '#fcc9e3', fontSize: '1.125rem' }}>♡ Seu amor ♡</p>
          </div>
          <Heart style={{ width: '48px', height: '48px', color: '#f9a8d4', marginTop: '2rem' }} />
        </div>
      );
    }

    const startIndex = ((page - 2) * 6) % phrases.length;
    const pagesPhrases = [];
    for (let i = 0; i < 6; i++) {
      pagesPhrases.push(phrases[(startIndex + i) % phrases.length]);
    }

    return (
      <div style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        {pagesPhrases.map((phrase, idx) => (
          <p key={idx} style={{
            fontSize: '1.125rem',
            color: '#ec4899',
            lineHeight: '1.75',
            marginBottom: '1.5rem',
            fontFamily: 'Playfair Display, serif'
          }}>
            {phrase}
          </p>
        ))}
      </div>
    );
  };

  const nextPage = () => {
    if (currentPage < 200 && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const prevPage = () => {
    if (currentPage > 1 && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap');
        
        @keyframes flipPage {
          0% { transform: perspective(1000px) rotateY(0deg); }
          50% { transform: perspective(1000px) rotateY(-90deg); }
          100% { transform: perspective(1000px) rotateY(0deg); }
        }
        
        .flipping {
          animation: flipPage 0.6s ease-in-out;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
      `}</style>
      
      <div style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        background: 'linear-gradient(135deg, #ffeef8 0%, #e9d5ff 50%, #fce7f3 100%)',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1
      }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '600px', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          {/* O Livro */}
          <div 
            className={isFlipping ? 'flipping' : ''}
            style={{
              position: 'relative',
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.5)',
              width: '100%',
              maxWidth: '500px',
              height: '600px',
              zIndex: 3
            }}
          >
            {/* Conteúdo da página */}
            <div style={{ position: 'relative', height: '100%', zIndex: 4 }}>
              {getPageContent(currentPage)}
            </div>

            {/* Número da página */}
            <div style={{
              position: 'absolute',
              bottom: '1rem',
              right: '1.5rem',
              color: '#fcc9e3',
              fontSize: '0.875rem',
              fontFamily: 'Playfair Display, serif',
              zIndex: 5
            }}>
              {currentPage}
            </div>
          </div>

          {/* Botões de navegação */}
          <div style={{
            width: '100%',
            maxWidth: '500px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '1.5rem',
            padding: '0 0.5rem',
            position: 'relative',
            zIndex: 10
          }}>
            <button
              onClick={prevPage}
              disabled={currentPage === 1 || isFlipping}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                borderRadius: '9999px',
                border: 'none',
                cursor: currentPage === 1 || isFlipping ? 'not-allowed' : 'pointer',
                backgroundColor: currentPage === 1 || isFlipping ? '#fbcfe8' : '#f9a8d4',
                color: currentPage === 1 || isFlipping ? '#fcc9e3' : 'white',
                fontFamily: 'Playfair Display, serif',
                fontSize: '1rem',
                transition: 'all 0.3s',
                pointerEvents: currentPage === 1 || isFlipping ? 'none' : 'auto',
                zIndex: 11
              }}
            >
              <ChevronLeft style={{ width: '20px', height: '20px' }} />
              Anterior
            </button>

            <div style={{
              color: '#ec4899',
              fontWeight: '600',
              fontFamily: 'Playfair Display, serif',
              zIndex: 11
            }}>
              {currentPage} de 200
            </div>

            <button
              onClick={nextPage}
              disabled={currentPage === 200 || isFlipping}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                borderRadius: '9999px',
                border: 'none',
                cursor: currentPage === 200 || isFlipping ? 'not-allowed' : 'pointer',
                backgroundColor: currentPage === 200 || isFlipping ? '#fbcfe8' : '#f9a8d4',
                color: currentPage === 200 || isFlipping ? '#fcc9e3' : 'white',
                fontFamily: 'Playfair Display, serif',
                fontSize: '1rem',
                transition: 'all 0.3s',
                pointerEvents: currentPage === 200 || isFlipping ? 'none' : 'auto',
                zIndex: 11
              }}
            >
              Próxima
              <ChevronRight style={{ width: '20px', height: '20px' }} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RomanticBook;