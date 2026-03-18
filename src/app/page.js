'use client';
// Import React dan hook useState untuk mengelola state komponen
import React, { useState, useEffect } from 'react';
// Import komponen GameBoard dan ScoreBoard
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
// Import react-icons
import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaFire, FaBolt, FaGem, FaMoon} from 'react-icons/fa';

// Daftar icon yang digunakan sebagai isi kartu (8 pasang = 16 kartu)
const ICONS = [
    { icon: FaAppleAlt, color: '#ef4444' },
    { icon: FaLemon, color: '#eab308' },
    { icon: FaHeart, color: '#ec4899' },
    { icon: FaStar, color: '#f97316' },
    { icon: FaFire, color: '#ff4500' },
    { icon: FaBolt, color: '#1669f9' },
    { icon: FaGem, color: '#7c16f9' },
    { icon: FaMoon, color: '#4f16f9' },
];

// Fungsi untuk mengacak urutan array menggunakan algoritma Fisher-Yates
// Menerima parameter 'array' dan mengembalikan array yang sudah diacak
const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

// Fungsi untuk membuat set kartu baru
// Menggandakan setiap icon (untuk membuat pasangan), lalu mengacak urutannya
const createCards = (pairCount) => {
    const selectedIcons = ICONS.slice(0, pairCount);
    const paired = selectedIcons.flatMap((item, index) => [
        { id: index * 2, icon: item.icon, color: item.color, pairId: index },
        { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
    ]);
    return shuffleArray(paired);
};

export default function Home() {
    // State 'cards' menyimpan array kartu yang sudah diacak
    const [cards, setCards] = useState([]);

    // State 'flippedCards' menyimpan id kartu yang sedang terbuka (maks 2)
    const [flippedCards, setFlippedCards] = useState([]);

    // State 'matchedCards' menyimpan id kartu yang sudah berhasil dicocokkan
    const [matchedCards, setMatchedCards] = useState([]);

    // State 'moves' menyimpan jumlah percobaan yang dilakukan pemain
    const [moves, setMoves] = useState(0);

    // State 'time' menyimpan berapa detik permainan berjalan
    const [time, setTime] = useState(0); 

    // State 'level' menyimpan level permainan (easy, medium, hard)
    const [level, setLevel] = useState("easy"); 

    // State 'pairs' menentukan jumlah pasangan kartu
    const [pairs, setPairs] = useState(4); 

    // useEffect untuk inisialisasi kartu saat komponen pertama kali dirender
    useEffect(() => {
        setCards(createCards(pairs));
    }, [pairs]);

    const matchedCount = matchedCards.length / 2; 

    useEffect(() => { 
        if (matchedCount === pairs) return;

        const timer = setInterval(() => { 
            setTime(prev => prev +1);
        }, 1000); 

        return () => clearInterval(timer);
    }, [matchedCount, pairs]);

    // useEffect untuk mengecek kecocokan setiap kali 2 kartu terbuka
    useEffect(() => {
        // Hanya cek jika sudah ada 2 kartu terbuka
        if (flippedCards.length === 2) {
            const [firstId, secondId] = flippedCards;
            const firstCard = cards.find(c => c.id === firstId);
            const secondCard = cards.find(c => c.id === secondId);

            // Tambah jumlah percobaan setiap kali 2 kartu dibuka
            setMoves(prev => prev + 1);

            // Jika kedua kartu memiliki pairId yang sama, berarti cocok
            if (firstCard.pairId === secondCard.pairId) {
                // Tambahkan kedua kartu ke matchedCards
                setMatchedCards(prev => [...prev, firstId, secondId]);
                setFlippedCards([]);
            } else {
                // Jika tidak cocok, tutup kembali setelah 800ms
                const timer = setTimeout(() => {
                    setFlippedCards([]);
                }, 800);
                return () => clearTimeout(timer);
            }
        }
    }, [flippedCards, cards]);

    // Fungsi untuk membalik kartu ketika diklik
    // Menerima parameter 'id' untuk mengidentifikasi kartu yang diklik
    const handleCardFlip = (id) => {
        // Hanya izinkan membalik jika kurang dari 2 kartu terbuka
        // dan kartu yang diklik bukan kartu yang sudah terbuka
        if (flippedCards.length < 2 && !flippedCards.includes(id)) {
            setFlippedCards(prev => [...prev, id]);
        }
    };

    // Fungsi untuk mereset permainan ke kondisi awal
    const resetGame = () => {
        setCards(createCards(pairs));
        setFlippedCards([]);
        setMatchedCards([]);
        setMoves(0);
        setTime(0);
    };

    const changeLevel = (selectedLevel) => { 
      if (selectedLevel === "easy") { 
        setPairs(4); 
        setLevel("easy"); 
      }

      if (selectedLevel === "medium") { 
        setPairs(6); 
        setLevel("medium");
      }

      if (selectedLevel === "hard") { 
        setPairs(8); 
        setLevel("hard");
      }

      setFlippedCards([]); 
      setMatchedCards([]); 
      setMoves(0);
      setTime(0); 
    };

    return (
        // Container utama dengan background gradient dan tinggi minimal sesuai viewport
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#1e1b4b] to-[#020617] p-4">
            {/* Judul aplikasi */}
            <h1 className="float-title-shimmer">
                <GiCardJoker className="text-yellow-300" />
                <span>Memory Card</span>
            </h1>

            <div className="flex gap-3 mb-4"> 
                <button 
                  onClick={() => changeLevel("easy")}
                  className={`px-4 py-2 rounded-full transition-transform duration-300 ${level === "easy" 
                    ? "bg-yellow-100 text-black scale-110 shadow-lg" 
                    : "bg-gray-700 text-white hover:bg-yellow-100 hover:text-black hover:scale-105 hover:shadow-md"}`}
                > 
                😊Easy
                </button>

                <button 
                  onClick={() => changeLevel("medium")}
                  className={`px-4 py-2 rounded-full transition-transform duration-300 ${level === "medium" 
                    ? "bg-yellow-100 text-black scale-110 shadow-lg" 
                    : "bg-gray-700 text-white hover:bg-yellow-100 hover:text-black hover:scale-105 hover:shadow-md"}`}
                > 
                😑Medium
                </button>

                <button 
                  onClick={() => changeLevel("hard")}
                  className={`px-4 py-2 rounded-full transition-transform duration-300 ${level === "hard" 
                    ? "bg-yellow-100 text-black scale-110 shadow-lg" 
                    : "bg-gray-700 text-white hover:bg-yellow-100 hover:text-black hover:scale-105 hover:shadow-md"}`}
                > 
                ☠️Hard
                </button>
            </div>

            {/* Komponen ScoreBoard untuk menampilkan skor */}
            <ScoreBoard 
                moves={moves}
                time={time}
                matchedCount={matchedCards.length / 2}
                totalPairs={pairs}
                onReset={resetGame}
            />

            {/* Komponen GameBoard untuk menampilkan grid kartu */}
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/10">
                <GameBoard 
                    cards={cards}
                    flippedCards={flippedCards}
                    matchedCards={matchedCards}
                    onFlip={handleCardFlip}
                />
            </div>
        </div>
    );
}