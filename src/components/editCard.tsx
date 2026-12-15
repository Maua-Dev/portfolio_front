import { useState } from "react";
import QuoteCard from "./quoteCard";
import type { QuoteCarouselMember } from "../types/memberInfo";
import { FALLBACK_PROFILE_IMAGE_URL } from "../utils/constants";

type editCardProps = {
  member?: QuoteCarouselMember | null;
  onConfirm: (data: QuoteCarouselMember) => void;
  onClose: () => void;
};

export default function EditCardModal({
  member,
  onConfirm,
  onClose,
}: editCardProps) {
  const [quote, setQuote] = useState(member?.quote ?? "");
  const [name, setName] = useState(member?.name ?? "");
  const [role, setRole] = useState(member?.role ?? "");
  const [showPreview, setShowPreview] = useState(false);

  const isValid = [quote, name, role].every((value) => value.trim() !== "");

  const handleConfirm = () => {
    if (!isValid) return;
    onConfirm({
      quote: quote.trim(),
      name: name.trim(),
      role: role.trim(),
      photoPath: member?.photoPath ?? null,
    });
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/50">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={member ? "Editar depoimento" : "Criar depoimento"}
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-xl bg-[linear-gradient(135deg,rgb(255,255,255)_0%,rgb(253,236,236)_55%,rgb(248,201,201)_100%)]"
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-lg text-gray-700"
        >
          ✕
        </button>

        <div className="flex flex-col gap-6 pt-6">
          <label className="flex flex-col gap-2">
            <span className="text-base sm:text-lg">Depoimento:</span>
            <textarea
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Digite o depoimento"
              rows={5}
              className="w-full resize-none rounded-lg p-3 text-sm sm:text-base outline-none bg-white/70"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm sm:text-base">Nome do Membro:</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite o nome do membro"
              className="w-full rounded-lg px-3 py-2 text-sm sm:text-base outline-none bg-white/70"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm sm:text-base">Cargo:</span>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Digite o cargo do membro"
              className="w-full rounded-lg px-3 py-2 text-sm sm:text-base outline-none bg-white/70"
            />
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!isValid}
              className="rounded-lg px-4 py-1.5 text-sm bg-[#4a0404] text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirmar
            </button>

            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              className="rounded-lg px-4 py-1.5 text-sm bg-[#4a0404] text-white"
            >
              Preview
            </button>
          </div>

          {showPreview && (
            <div className="flex justify-center">
              <QuoteCard
                image={member?.photoPath ?? FALLBACK_PROFILE_IMAGE_URL}
                name={name}
                area={role}
                quote={quote}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}