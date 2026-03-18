import React from 'react';
import { FaQuestion } from 'react-icons/fa';

// Komponen untuk menampilkan satu kartu memori
// props:
// - card: objek yang berisi informasi kartu (id, icon, color, pairId)
// - isFlipped: boolean apakah kartu sedang terbuka
// - isMatched: boolean apakah kartu sudah berhasil dicocokkan
// - onFlip: fungsi yang dipanggil ketika kartu diklik
function Card({ card, isFlipped, isMatched, onFlip }) {
    // Handler ketika kartu diklik
    // Hanya bisa diklik jika kartu belum terbuka dan belum matched
    const handleClick = () => {
        if (!isFlipped && !isMatched) {
            onFlip(card.id);
        }
    };

    const isOpen = isFlipped || isMatched;
    const isActive = isFlipped && !isMatched;
    const IconComponent = card.icon;

    // Menentukan className berdasarkan status kartu
    const cardClass = `relative w-24 h-24 flex items-center justify-center text-3xl rounded-2xl cursor-pointer select-none transition-all duration-300 transform overflow-hidden
    ${isOpen 
    ? `bg-white shadow-md ${isActive ? 'animate-float' : ''}` 
    : 'bg-[linear-gradient(135deg,#f1fec6,#e5f3d4,#cbb8e8,#a882dd)] shadow-[0_0_20px_rgba(168,85,247,0.7)] hover:scale-110 hover:shadow-[0_0_35px_rgba(168,85,247,1)]'} 
    ${isMatched ? 'opacity-80 ring-2 ring-green-400 animate-matched' : ''}`;

    return (
        <div onClick={handleClick} className={cardClass}>
            {/* Tampilkan icon jika kartu terbuka atau sudah cocok, tampilkan ? jika tertutup */}
            {isOpen ? (
                <span className="animate-bounce-once">
                    <IconComponent style={{ color: card.color }} />
                </span>
            ) : (
                <FaQuestion className="text-white/60 text-xl" />
            )}
        </div>
    );
}

export default Card;