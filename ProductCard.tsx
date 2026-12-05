import { useState } from 'react';
import { useStore } from '../lib/store';
import { getPrice, SIZES } from '../lib/types';
import type { ProductVariant, CupSize } from '../lib/types';
import { rupiah } from '../lib/format';

const VARIANT_INFO: Record<ProductVariant, { desc: string; img?: string }> = {
  Original: {
    desc: 'Lembut, creamy, dengan perpaduan pisang dan crumble yang bikin nagih.',
    img: 'https://ai.zenhosta.com/api/media/web-ai/users/f69cd05e-3bd3-4813-b926-2c1107216e96/d2ea2ceb-eb0b-4db1-a6a8-4297dd7b95bf.jpg',
  },
  Tiramisu: {
    desc: 'Sensasi creamy dengan sentuhan rasa tiramisu yang nikmat.',
    img: 'https://ai.zenhosta.com/api/media/web-ai/users/f69cd05e-3bd3-4813-b926-2c1107216e96/0457dcf2-8db5-4bcf-87c4-33c1262ab62b.jpg',
  },
  Matcha: {
    desc: 'Perpaduan creamy banana pudding dengan aroma matcha greentea autentik yang harum dan lembut.',
    // Jika nanti punya URL foto Matcha, tempel di bawah ini:
    // img: 'https://...',
  },
};

export default function ProductCard({ variant }: { variant: ProductVariant }) {
  const { addItem } = useStore();
  const [size, setSize] = useState<CupSize>('Kecil');
  const [qty, setQty] = useState(1);

  const info = VARIANT_INFO[variant];
  const currentPrice = getPrice(variant, size);

  return (
    <div className="rounded-2xl border border-amber-100 bg-white shadow-sm p-5 flex flex-col gap-4 justify-between">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-amber-900">{variant}</h3>
            {variant === 'Matcha' && (
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                Baru!
              </span>
            )}
          </div>
          <p className="text-sm text-amber-700/70 mt-1">{info.desc}</p>
        </div>

        {info.img ? (
          <img
            src={info.img}
            alt={variant}
            className="h-20 w-20 rounded-xl object-cover shrink-0"
          />
        ) : (
          <div className="h-20 w-20 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-3xl shrink-0">
            🍵
          </div>
        )}
      </div>

      <div>
        <span className="text-xs font-semibold uppercase tracking-wide text-amber-700/70">Ukuran</span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${
                size === s
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-amber-200 text-amber-800 hover:bg-amber-50'
              }`}
            >
              Cup {s} — {rupiah(getPrice(variant, s))}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-9 w-9 rounded-full border border-amber-200 text-amber-800 font-bold"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold text-amber-900">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            className="h-9 w-9 rounded-full border border-amber-200 text-amber-800 font-bold"
          >
            +
          </button>
        </div>
        <button
          onClick={() => addItem({ produk: variant, ukuran: size, jumlah: qty, hargaSatuan: currentPrice })}
          className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
        >
          Tambah
        </button>
      </div>
    </div>
  );
}
